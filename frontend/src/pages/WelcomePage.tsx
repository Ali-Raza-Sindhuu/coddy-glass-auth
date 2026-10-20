import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { AuthUser } from "../api/auth";
import PandaArt from "../components/PandaArt";

export default function WelcomePage({ user, onLogout }: { user: AuthUser; onLogout: () => Promise<void> }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const reduced = useReducedMotion();
  const navigate = useNavigate();
  const firstName = user.name.trim().split(/\s+/)[0] || "friend";

  const logout = async () => {
    setBusy(true);
    setError("");
    try {
      await onLogout();
      navigate("/login", { replace: true });
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Could not sign out. Please try again.");
      setBusy(false);
    }
  };

  return <main className="site-shell">
    <motion.section className="experience-card experience-card--welcome" initial={reduced ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
      <header className="site-header"><span className="brand">panda<span>.</span></span><span className="site-header__tag">YOU MADE IT</span><span className="site-header__index">02 / 02</span></header>
      <div className="experience-grid">
        <div className="experience-copy">
          <span className="eyebrow"><span className="eyebrow__line" /> YOUR SPACE IS READY</span>
          <h1>Welcome,<br /><em>{firstName}.</em></h1>
          <p className="lead">The good part starts here. Take a moment, settle in, and enjoy the view.</p>
          <div className="profile-card">
            {user.avatar ? <img src={user.avatar} alt="Your Google profile" referrerPolicy="no-referrer" /> : <span className="profile-card__initial">{firstName.charAt(0).toUpperCase()}</span>}
            <div><strong>{user.name}</strong><small>{user.email}</small></div>
            <span className="profile-card__check" aria-label="Signed in">✓</span>
          </div>
          <button className="signout-button" type="button" onClick={() => void logout()} disabled={busy}>
            <LogOut size={18} aria-hidden="true" /> {busy ? "Signing out…" : "Sign out"} <ArrowRight size={18} aria-hidden="true" />
          </button>
          {error && <p className="auth-message" role="alert">{error}</p>}
        </div>
        <div className="experience-art"><PandaArt compact /><span className="art-caption">GOOD THINGS BEGIN HERE.</span></div>
      </div>
      <footer className="site-footer"><span>YOU BELONG HERE</span><span>GO ON, TAKE IT IN <ArrowRight size={14} aria-hidden="true" /></span></footer>
    </motion.section>
  </main>;
}
