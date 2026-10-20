# Panda — Google Auth Experience

A two-page Google sign-in demo with a dark forest palette, an original panda illustration, and a personalized welcome screen. Built with React, TypeScript, Vite, Express, Passport, and Framer Motion.

![Panda login screen](docs/preview.png)

## Highlights

- One real authentication method: Google OAuth 2.0 with a verified Google email.
- Server-side sessions with an opaque, `httpOnly` cookie; Google secrets stay on the backend.
- Protected `/welcome` route with profile photo, display name, and sign-out.
- Responsive design, keyboard focus states, loading and error feedback, and reduced-motion support.
- Local sessions run without a database. Production sessions use MongoDB.

## Run locally

```bash
npm run setup
npm run dev
```

Open the Vite URL printed in the terminal. The API runs on port 5000 by default; Vite may choose another free frontend port.

Use Node.js 22.12+ (Node.js 24 recommended). In Windows PowerShell, use `npm.cmd` in place of `npm` if script execution is disabled. You do not need to change the system execution policy.

Copy `backend/.env.example` to `backend/.env` and set `SESSION_SECRET`, `GOOGLE_CLIENT_ID`, and `GOOGLE_CLIENT_SECRET`. The existing `JWT_SECRET` variable is also accepted as a session-secret fallback. Create a **Web application** OAuth client in Google Cloud and add `http://localhost:5000/api/auth/google/callback` to its authorized redirect URIs. The app renders without credentials, but Google sign-in requires valid values. For production, also set `MONGODB_URI`, `CLIENT_URL`, and `API_URL`; add the production callback URL to the Google client.

## Checks

```bash
npm run check
```

The checks compile both apps, lint the frontend, and verify OAuth redirects and state rejection, verified-email handling, session rotation, profile access, logout, origin restrictions, production security headers, and built frontend routes. Tests simulate Google's profile response; they never use real OAuth credentials or connect to MongoDB. Run `npm run build` before running `npm test` on its own because the production route checks use the built frontend.

## Production

Run `npm run build`, set `NODE_ENV=production`, then run `npm start`. The backend serves both the built frontend and `/api`. Use an HTTPS reverse proxy and set `CLIENT_URL` and `API_URL` to the same public origin (for example `https://panda.example.com`). Set a stable, randomly generated `SESSION_SECRET`, valid Google credentials, and `MONGODB_URI`. The proxy must forward the original HTTPS protocol so secure session cookies can be issued. Register `https://panda.example.com/api/auth/google/callback` with Google.

`backend/.env` is loaded relative to the backend directory, regardless of the launch directory. Vite reads the backend's `API_URL` or `PORT` for its local proxy, so changing the API port does not require changing frontend code. Keep `VITE_API_URL` unset for the supported single-origin setup.

If Google rejects the redirect URI, compare the callback in Google Cloud with `API_URL` exactly, including scheme, hostname, and port. If sign-in is unavailable, check that both Google credentials are set and restart the backend. A real Google account sign-in is a separate manual check; the automated tests cannot validate Google Cloud credentials or consent-screen settings.
