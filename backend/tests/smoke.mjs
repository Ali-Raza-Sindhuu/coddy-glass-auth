import assert from "node:assert/strict";
import { once } from "node:events";
import passport from "passport";
import session from "express-session";
import MongoStore from "connect-mongo";

process.env.NODE_ENV = "development";
process.env.SESSION_SECRET = "a-test-secret-long-enough-for-session-signing";
process.env.GOOGLE_CLIENT_ID = "test-client-id";
process.env.GOOGLE_CLIENT_SECRET = "test-client-secret";
process.env.CLIENT_URL = "http://localhost:5173";
process.env.API_URL = "http://localhost:5000";

const { createApp } = await import("../dist/app.js");
const { config } = await import("../dist/config.js");
const server = createApp().listen(0);
await once(server, "listening");
let productionServer;

try {
  const base = `http://127.0.0.1:${server.address().port}`;
  const health = await fetch(`${base}/api/health`);
  assert.deepEqual(await health.json(), { ok: true });
  assert.equal(health.headers.get("x-powered-by"), null);
  assert.doesNotMatch(health.headers.get("content-security-policy"), /upgrade-insecure-requests/);

  const providers = await fetch(`${base}/api/auth/providers`);
  assert.deepEqual(await providers.json(), { google: true });

  const me = await fetch(`${base}/api/auth/me`);
  assert.equal(me.status, 401);
  assert.equal(me.headers.get("cache-control"), "no-store");

  const localCors = await fetch(`${base}/api/auth/me`, { headers: { Origin: "http://localhost:5177" } });
  assert.equal(localCors.headers.get("access-control-allow-origin"), "http://localhost:5177");
  const foreignCors = await fetch(`${base}/api/auth/me`, { headers: { Origin: "https://untrusted.example" } });
  assert.equal(foreignCors.headers.get("access-control-allow-origin"), null);
  const foreignLogout = await fetch(`${base}/api/auth/logout`, { method: "POST", headers: { Origin: "https://untrusted.example" } });
  assert.equal(foreignLogout.status, 403);

  const start = await fetch(`${base}/api/auth/google?origin=http%3A%2F%2Flocalhost%3A5177`, { redirect: "manual" });
  assert.equal(start.status, 302);
  assert.match(start.headers.get("location") || "", /^https:\/\/accounts\.google\.com\/o\/oauth2\/v2\/auth/);
  assert.match(start.headers.get("set-cookie") || "", /coddy\.sid=/);
  const authorization = new URL(start.headers.get("location"));
  assert.equal(authorization.searchParams.get("redirect_uri"), "http://localhost:5000/api/auth/google/callback");
  assert.ok(authorization.searchParams.get("state"));
  assert.match(start.headers.get("set-cookie"), /HttpOnly/);
  const initialCookie = start.headers.get("set-cookie").split(";")[0];

  // A callback without matching OAuth state must fail before a token exchange.
  const invalidState = await fetch(`${base}/api/auth/google/callback?code=fake&state=invalid`, {
    redirect: "manual", headers: { Cookie: initialCookie },
  });
  assert.equal(invalidState.headers.get("location"), "http://localhost:5177/login?auth=error");

  // Replace only Google's external response to exercise our real session lifecycle.
  passport.use("google", {
    name: "google",
    authenticate(req) {
      this.success({
        displayName: "Test Panda",
        emails: [{ value: "panda@example.test" }],
        photos: [{ value: "https://lh3.googleusercontent.com/test-avatar" }],
        _json: { email_verified: req.query.verified !== "false", email: "panda@example.test" },
      });
    },
  });
  const rejected = await fetch(`${base}/api/auth/google/callback?verified=false`, { redirect: "manual" });
  assert.equal(rejected.headers.get("location"), "http://localhost:5173/login?auth=error");
  assert.equal(rejected.headers.get("set-cookie"), null);

  const signedIn = await fetch(`${base}/api/auth/google/callback`, {
    redirect: "manual", headers: { Cookie: initialCookie },
  });
  assert.equal(signedIn.headers.get("location"), "http://localhost:5177/welcome");
  const authenticatedCookie = signedIn.headers.get("set-cookie").split(";")[0];
  assert.notEqual(authenticatedCookie, initialCookie, "Sign-in must rotate the session ID");
  const profile = await fetch(`${base}/api/auth/me`, { headers: { Cookie: authenticatedCookie } });
  assert.deepEqual(await profile.json(), {
    name: "Test Panda", email: "panda@example.test", avatar: "https://lh3.googleusercontent.com/test-avatar",
  });
  const oldSession = await fetch(`${base}/api/auth/me`, { headers: { Cookie: initialCookie } });
  assert.equal(oldSession.status, 401);

  const logout = await fetch(`${base}/api/auth/logout`, { method: "POST", headers: { Cookie: authenticatedCookie } });
  assert.equal(logout.status, 204);
  assert.match(logout.headers.get("set-cookie"), /Expires=Thu, 01 Jan 1970/);
  const afterLogout = await fetch(`${base}/api/auth/me`, { headers: { Cookie: authenticatedCookie } });
  assert.equal(afterLogout.status, 401);

  config.googleClientId = "";
  const unavailable = await fetch(`${base}/api/auth/google`);
  assert.equal(unavailable.status, 501);
  const unavailableProvider = await fetch(`${base}/api/auth/providers`);
  assert.deepEqual(await unavailableProvider.json(), { google: false });
  const missingRoute = await fetch(`${base}/api/missing`);
  assert.equal(missingRoute.status, 404);

  // Verify built UI routing and security headers without needing a live MongoDB.
  config.production = true;
  config.mongoUri = "";
  assert.throws(() => createApp(), /SESSION_SECRET and MONGODB_URI/);
  config.mongoUri = "mongodb://unused-in-this-test";
  const originalStore = MongoStore.create;
  MongoStore.create = () => new session.MemoryStore();
  try {
    productionServer = createApp().listen(0);
    await once(productionServer, "listening");
  } finally {
    MongoStore.create = originalStore;
  }
  const productionBase = `http://127.0.0.1:${productionServer.address().port}`;
  for (const route of ["/login", "/welcome"]) {
    const page = await fetch(`${productionBase}${route}`, { headers: { Accept: "text/html" } });
    assert.equal(page.status, 200);
    assert.match(await page.text(), /<div id="root"><\/div>/);
    assert.match(page.headers.get("content-security-policy"), /https:\/\/\*\.googleusercontent\.com/);
    assert.match(page.headers.get("content-security-policy"), /upgrade-insecure-requests/);
  }
  const artwork = await fetch(`${productionBase}/panda-hero.png`);
  assert.equal(artwork.status, 200);
  assert.match(artwork.headers.get("content-type"), /image\/png/);
  const productionMissing = await fetch(`${productionBase}/api/missing`, { headers: { Accept: "text/html" } });
  assert.equal(productionMissing.status, 404);
  const productionCors = await fetch(`${productionBase}/api/auth/me`, { headers: { Origin: "http://localhost:5177" } });
  assert.equal(productionCors.headers.get("access-control-allow-origin"), null);

  console.log("Authentication, session, origin protection, and production UI checks passed");
} finally {
  await Promise.all([server, productionServer].filter(Boolean).map((active) => new Promise((resolve) => {
    active.close(resolve);
    active.closeAllConnections();
  })));
}
