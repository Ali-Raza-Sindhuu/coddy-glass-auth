import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, LockKeyhole, LoaderCircle } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { useLocation } from "react-router-dom";
import PandaArt from "../components/PandaArt";
import { authApi } from "../api/auth";

export default function LoginPage() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const reduced = useReducedMotion();
  const location = useLocation();
  const oauthError = new URLSearchParams(location.search).get("auth") === "error"
    ? "Google sign-in could not be completed. Please try again."
    : "";

  const startGoogle = async () => {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const { google } = await authApi.providers();
      if (!google) throw new Error("Google sign-in is currently unavailable. Please try again later.");
      window.location.assign(authApi.googleUrl());
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Google sign-in is unavailable.");
      setBusy(false);
    }
  };

  return <main className="site-shell">
    <motion.section className="experience-card" initial={reduced ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
      <header className="site-header">
        <a className="brand" href="/login" aria-label="Panda home">panda<span>.</span></a>
        <span className="site-header__tag">A MOMENT TO ARRIVE</span>
        <span className="site-header__index">01 / 02</span>
      </header>

      <div className="experience-grid">
        <div className="experience-copy">
          <span className="eyebrow"><span className="eyebrow__line" /> YOUR SPACE AWAITS</span>
          <h1>Welcome<br /><em>to your <br className="mobile-break" />space.</em></h1>
          <p className="lead">A little calm, a little wonder, and a place that feels like yours. Come on in.</p>

          <button className="google-button" type="button" onClick={() => void startGoogle()} disabled={busy} aria-busy={busy}>
            {busy ? <LoaderCircle className="google-button__spinner" size={22} aria-hidden="true" /> : <FcGoogle size={23} aria-hidden="true" />}
            <span>{busy ? "Connecting to Google…" : "Continue with Google"}</span>
            <ArrowUpRight size={19} strokeWidth={1.7} aria-hidden="true" />
          </button>
          {(error || oauthError) && <p className="auth-message" role="alert">{error || oauthError}</p>}
          <p className="privacy-note"><LockKeyhole size={14} aria-hidden="true" /> Secure sign-in through your Google account.</p>
        </div>

        <div className="experience-art"><PandaArt /><span className="art-caption">TAKE A BREATH. YOU’RE HERE.</span></div>
      </div>

      <footer className="site-footer"><span>MADE FOR THE CURIOUS</span><span>ONE STEP CLOSER <ArrowUpRight size={14} aria-hidden="true" /></span></footer>
    </motion.section>
  </main>;
}
