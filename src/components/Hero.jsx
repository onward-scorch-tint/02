import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, MoveDown } from "lucide-react";
import { Button } from "./ui/button.jsx";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="home" className="page-wrap pb-16 pt-16 sm:pb-20 sm:pt-24">
      <div className="grid items-end gap-10 lg:grid-cols-[1.35fr_.65fr] lg:gap-14">
        <div>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="eyebrow"
          >
            <span className="eyebrow-mark">✳</span> Small studio. Big-picture thinking. <span className="ml-2 text-muted/60">/ 01—04</span>
          </motion.div>
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08 }}
            className="hero-title mt-7"
          >
            Digital,<br />with <em>intention.</em>
          </motion.h1>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="max-w-[330px] pb-2 lg:ml-auto"
        >
          <p className="text-sm leading-7 text-ink/65">
            We make brands clearer, products easier and digital experiences more human. Strategy and craft, working as one.
          </p>
          <Button asChild className="mt-7">
            <a href="#work">Explore the work <ArrowDownRight size={16} /></a>
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, scale: 0.985 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.25 }}
        className="hero-art mt-14"
        role="img"
        aria-label="Abstract sculptural composition in green, clay and lime"
      >
        <div className="art-grid" />
        <div className="art-sun" />
        <div className="art-orbit" />
        <div className="art-pillar" />
        <div className="art-cut" />
        <div className="art-grain" />
        <div className="absolute bottom-5 left-5 z-10 flex items-center gap-3 text-[9px] uppercase tracking-[.16em] text-paper/85 sm:bottom-7 sm:left-8">
          <span className="h-px w-8 bg-acid" /> Form follows feeling — 2026
        </div>
        <div className="art-index">F / 001</div>
      </motion.div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
        <span className="micro-label">Independent digital studio</span>
        <span className="micro-label hidden sm:block">Strategy · Identity · Experience</span>
        <a href="#work" className="micro-label inline-flex items-center gap-2 transition-colors hover:text-clay">
          Scroll to explore <MoveDown size={13} />
        </a>
      </div>
    </section>
  );
}
