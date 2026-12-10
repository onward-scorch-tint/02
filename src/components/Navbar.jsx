import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "./ui/button.jsx";

const navigation = [
  { label: "Work", href: "#work" },
  { label: "Approach", href: "#approach" },
  { label: "Capabilities", href: "#capabilities" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="shell flex h-[78px] items-center justify-between">
        <a href="#top" className="brand" aria-label="Forma home">forma<span>.</span></a>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Main navigation">
          {navigation.map((item, index) => (
            <a key={item.href} className="nav-item" href={item.href}>
              <span className="nav-index">0{index + 1}</span>{item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-7 md:flex">
          <span className="header-location">Based anywhere / Working everywhere</span>
          <Button asChild size="sm" variant="outline">
            <a href="#contact">Start a conversation <ArrowUpRight size={14} /></a>
          </Button>
        </div>

        <button
          type="button"
          className="mobile-menu-button md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="mobile-nav md:hidden"
            aria-label="Mobile navigation"
          >
            <div className="shell pb-5 pt-1">
              {navigation.map((item, index) => (
                <a key={item.href} href={item.href} onClick={close} className="mobile-nav-link">
                  <span><small>0{index + 1}</small>{item.label}</span>
                  <ArrowUpRight size={17} />
                </a>
              ))}
              <a href="#contact" onClick={close} className="mobile-nav-contact">
                Start a conversation <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
