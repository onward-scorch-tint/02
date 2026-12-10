import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "./ui/button.jsx";

const links = [
  { label: "Selected work", href: "#work" },
  { label: "Our thinking", href: "#about" },
  { label: "What we do", href: "#services" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/90 backdrop-blur-xl">
      <div className="page-wrap flex h-[76px] items-center justify-between">
        <a className="wordmark" href="#home" aria-label="Forma home" onClick={closeMenu}>
          forma<span>®</span>
        </a>

        <nav className="hidden items-center gap-10 md:flex" aria-label="Main navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">{link.label}</a>
          ))}
        </nav>

        <div className="hidden items-center gap-7 md:flex">
          <span className="availability"><i /> Open for select projects</span>
          <Button asChild size="sm">
            <a href="#contact">Start a project <ArrowUpRight size={15} strokeWidth={1.8} /></a>
          </Button>
        </div>

        <button
          className="grid size-10 place-items-center border border-ink/15 md:hidden"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-line bg-paper md:hidden"
            aria-label="Mobile navigation"
          >
            <div className="page-wrap flex flex-col py-3">
              {links.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="flex items-center justify-between border-b border-line py-4 text-lg tracking-tight"
                >
                  <span><span className="mr-4 font-mono text-[10px] text-muted">0{index + 1}</span>{link.label}</span>
                  <ArrowUpRight size={17} />
                </a>
              ))}
              <a href="#contact" onClick={closeMenu} className="mt-4 flex items-center justify-between bg-ink px-4 py-4 text-xs text-paper">
                Start a project <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
