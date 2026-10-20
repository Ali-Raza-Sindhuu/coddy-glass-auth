import { motion, useReducedMotion } from "framer-motion";

export default function PandaArt({ compact = false }: { compact?: boolean }) {
  const reduced = useReducedMotion();
  return <div className={`panda-art ${compact ? "panda-art--compact" : ""}`} aria-label="Illustration of a friendly panda">
    <div className="panda-art__halo" />
    <div className="panda-art__ring panda-art__ring--one" />
    <div className="panda-art__ring panda-art__ring--two" />
    <motion.img
      src="/panda-hero.png"
      alt="Friendly illustrated panda in an olive jacket"
      className="panda-art__image"
      initial={reduced ? false : { opacity: 0, y: 28, scale: .94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: .85, ease: [0.22, 1, 0.36, 1] }}
    />
    <span className="panda-art__spark panda-art__spark--one" aria-hidden="true">✦</span>
    <span className="panda-art__spark panda-art__spark--two" aria-hidden="true">✦</span>
  </div>;
}
