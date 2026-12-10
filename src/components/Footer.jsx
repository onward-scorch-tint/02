import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-ink py-7 text-paper">
      <div className="page-wrap flex flex-wrap items-center justify-between gap-6">
        <a className="wordmark text-paper" href="#home" aria-label="Forma home">forma<span>®</span></a>
        <small className="font-mono text-[9px] tracking-[.08em] text-paper/45">© 2026 FORMA STUDIO. MADE WITH INTENTION.</small>
        <nav className="flex w-full gap-6 border-t border-white/15 pt-5 font-mono text-[9px] tracking-[.1em] text-paper/70 sm:w-auto sm:border-0 sm:pt-0" aria-label="Footer navigation">
          <a className="transition-colors hover:text-acid" href="#work">WORK</a>
          <a className="transition-colors hover:text-acid" href="#about">ABOUT</a>
          <a className="inline-flex items-center gap-1 transition-colors hover:text-acid" href="#contact">CONTACT <ArrowUpRight size={12} /></a>
        </nav>
      </div>
    </footer>
  );
}
