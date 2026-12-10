import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Button } from "./ui/button.jsx";

export default function Hero() {
  const reduced = useReducedMotion();

  return (
    <section id="top" className="shell hero-section">
      <div className="hero-overline">
        <span>Design / Digital / Direction</span>
        <span className="hero-date">Independent practice · Est. 2026</span>
      </div>

      <div className="hero-grid">
        <div className="hero-copy">
          <motion.h1
            initial={reduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            Clarity,<br />
            <span>made tangible.</span>
          </motion.h1>
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="hero-summary"
          >
            <p>
              We shape ideas into identities, products and digital experiences with purpose, precision and a point of view.
            </p>
            <Button asChild>
              <a href="#work">Explore selected work <ArrowUpRight size={16} /></a>
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.2 }}
          className="hero-composition"
          role="img"
          aria-label="Abstract architectural study in stone, sage and charcoal"
        >
          <div className="composition-top"><span>FORMA / 001</span><span>STUDY IN FORM</span></div>
          <div className="composition-frame">
            <div className="composition-disc" />
            <div className="composition-arc" />
            <div className="composition-block" />
            <div className="composition-plane" />
            <div className="composition-line" />
            <div className="composition-letter">F</div>
          </div>
          <div className="composition-bottom"><span>Structure before surface</span><span>01 — 04</span></div>
        </motion.div>
      </div>

      <div className="hero-foot">
        <span>Thoughtful by design.</span>
        <a href="#approach">Scroll to discover <ArrowDown size={13} /></a>
        <span className="hero-foot-right">Independent / Worldwide</span>
      </div>
    </section>
  );
}
