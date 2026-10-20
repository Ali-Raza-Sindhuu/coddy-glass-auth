import { Router } from "express";
import passport, { type Profile } from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { allowedOrigin, config, googleConfigured } from "../config.js";

export type AuthUser = { name: string; email: string; avatar: string | null };

declare module "express-session" {
  interface SessionData {
    user?: AuthUser;
    returnOrigin?: string;
  }
}

export const authRouter = Router();
authRouter.use((_req, res, next) => { res.setHeader("Cache-Control", "no-store"); next(); });

export function configureGoogle(): void {
  if (!googleConfigured()) return;
  passport.use("google", new GoogleStrategy({
    clientID: config.googleClientId,
    clientSecret: config.googleClientSecret,
    callbackURL: `${config.apiUrl}/api/auth/google/callback`,
    state: true,
  }, (_accessToken, _refreshToken, profile, done) => done(null, profile)));
}

function returnOrigin(candidate: unknown): string {
  if (typeof candidate !== "string") return config.clientUrl;
  try {
    const url = new URL(candidate);
    if (allowedOrigin(url.origin)) return url.origin;
  } catch { /* Use the configured frontend origin. */ }
  return config.clientUrl;
}

authRouter.get("/providers", (_req, res) => res.json({ google: googleConfigured() }));

authRouter.get("/me", (req, res) => {
  if (!req.session.user) return res.status(401).json({ message: "Not signed in" });
  res.json(req.session.user);
});

authRouter.post("/logout", (req, res, next) => {
  req.session.destroy((error) => {
    if (error) return next(error);
    res.clearCookie("coddy.sid", { httpOnly: true, sameSite: "lax", secure: config.production, path: "/" });
    res.status(204).end();
  });
});

authRouter.get("/google", (req, res, next) => {
  if (!googleConfigured()) return res.status(501).json({ message: "Google sign-in is not configured" });
  req.session.returnOrigin = returnOrigin(req.query.origin);
  passport.authenticate("google", { scope: ["profile", "email"], session: false })(req, res, next);
});

authRouter.get("/google/callback", (req, res, next) => {
  const origin = returnOrigin(req.session.returnOrigin);
  if (!googleConfigured()) return res.redirect(`${origin}/login?auth=error`);
  passport.authenticate("google", { session: false }, (error: unknown, profile: Profile | false) => {
    const raw = profile && profile as Profile & { _json?: { email_verified?: boolean; email?: string } };
    const email = raw && raw._json?.email_verified === true ? (raw._json.email || raw.emails?.[0]?.value) : undefined;
    if (error || !raw || !email) return res.redirect(`${origin}/login?auth=error`);
    const user: AuthUser = {
      name: raw.displayName || email.split("@")[0] || "Friend",
      email,
      avatar: raw.photos?.[0]?.value || null,
    };
    req.session.regenerate((regenerateError) => {
      if (regenerateError) return next(regenerateError);
      req.session.user = user;
      req.session.save((saveError) => {
        if (saveError) return next(saveError);
        res.redirect(`${origin}/welcome`);
      });
    });
  })(req, res, next);
});
