import express, { type ErrorRequestHandler } from "express";
import cors from "cors";
import helmet from "helmet";
import session from "express-session";
import MongoStore from "connect-mongo";
import passport from "passport";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { allowedOrigin, config } from "./config.js";
import { authRouter, configureGoogle } from "./routes/auth.js";

export function createApp() {
  const app = express();
  app.disable("x-powered-by");
  app.set("trust proxy", 1);
  app.use(helmet({
    contentSecurityPolicy: {
      directives: {
        imgSrc: ["'self'", "data:", "https://*.googleusercontent.com"],
        upgradeInsecureRequests: config.production ? [] : null,
      },
    },
    // Local HTTP must not be upgraded to HTTPS by the browser.
    strictTransportSecurity: config.production,
  }));
  app.use(cors({ origin: (origin, done) => done(null, !origin || allowedOrigin(origin)), credentials: true }));
  app.use((req, res, next) => {
    if (!["GET", "HEAD", "OPTIONS"].includes(req.method) && req.headers.origin && !allowedOrigin(req.headers.origin)) {
      return res.status(403).json({ message: "Origin is not allowed" });
    }
    next();
  });

  // Development sessions live in server memory. Production sessions use MongoDB.
  // The browser receives only an opaque, httpOnly session ID.
  if (config.production && (!config.sessionSecret || !config.mongoUri)) {
    throw new Error("SESSION_SECRET and MONGODB_URI are required in production");
  }
  app.use(session({
    name: "coddy.sid",
    secret: config.sessionSecret,
    resave: false,
    saveUninitialized: false,
    store: config.production ? MongoStore.create({ mongoUrl: config.mongoUri, ttl: 7 * 24 * 60 * 60 }) : undefined,
    cookie: { httpOnly: true, sameSite: "lax", secure: config.production, maxAge: 7 * 24 * 60 * 60 * 1000 },
  }));

  configureGoogle();
  app.use(passport.initialize());
  app.use("/api/auth", authRouter);
  app.get("/api/health", (_req, res) => res.json({ ok: true }));
  app.use("/api", (_req, res) => res.status(404).json({ message: "Not found" }));

  // A single public origin keeps the session cookie usable for both the UI and API.
  if (config.production) {
    const frontendDist = fileURLToPath(new URL("../../frontend/dist/", import.meta.url));
    if (!existsSync(frontendDist)) throw new Error("Frontend build is missing. Run npm run build from the project root.");
    app.use(express.static(frontendDist));
    app.use((req, res, next) => {
      if (req.method !== "GET" || !req.accepts("html")) return next();
      res.sendFile(path.join(frontendDist, "index.html"));
    });
  }
  app.use((_req, res) => res.status(404).json({ message: "Not found" }));

  const errorHandler: ErrorRequestHandler = (error: unknown, _req, res, _next) => {
    if (res.headersSent) return _next(error);
    console.error(error);
    res.status(500).json({ message: "Something went wrong" });
  };
  app.use(errorHandler);
  return app;
}
