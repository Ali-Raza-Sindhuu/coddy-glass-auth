import dotenv from "dotenv";
import { randomBytes } from "node:crypto";
import { fileURLToPath } from "node:url";

dotenv.config({ path: fileURLToPath(new URL("../.env", import.meta.url)), quiet: true });

const production = process.env.NODE_ENV === "production";

export const config = {
  port: Number(process.env.PORT || 5000),
  clientUrl: new URL(process.env.CLIENT_URL || "http://localhost:5173").origin,
  apiUrl: new URL(process.env.API_URL || `http://localhost:${process.env.PORT || 5000}`).origin,
  sessionSecret: process.env.SESSION_SECRET || process.env.JWT_SECRET || (production ? "" : randomBytes(32).toString("hex")),
  mongoUri: process.env.MONGODB_URI || "",
  googleClientId: process.env.GOOGLE_CLIENT_ID || "",
  googleClientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
  production,
} as const;

if (!Number.isInteger(config.port) || config.port < 1 || config.port > 65535) {
  throw new Error("PORT must be an integer between 1 and 65535");
}

export function allowedOrigin(origin: string): boolean {
  try {
    const url = new URL(origin);
    return url.origin === origin && (
      origin === config.clientUrl || origin === config.apiUrl ||
      (!config.production && url.protocol === "http:" && ["localhost", "127.0.0.1"].includes(url.hostname))
    );
  } catch {
    return false;
  }
}

export function googleConfigured(): boolean {
  return Boolean(config.sessionSecret && config.googleClientId && config.googleClientSecret);
}
