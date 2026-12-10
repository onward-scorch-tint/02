'use client';

import { useState } from "react";
import Link from "next/link";
import { NAV_ITEMS } from "../lib/site";
import SearchPanel from "./SearchPanel";

export default function SiteHeader({ stories }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const closePanels = () => {
    setMenuOpen(false);
    setSearchOpen(false);
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="wordmark" href="/" aria-label="Dayline home" onClick={closePanels}>
          <span className="wordmark-mark">d</span>
          <span className="wordmark-type">dayline<span className="wordmark-period">.</span></span>
          <span className="wordmark-note">INDEPENDENT JOURNALISM</span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <Link href={item.href} key={item.href}>{item.label}</Link>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="search-toggle"
            type="button"
            aria-expanded={searchOpen}
            aria-controls="site-search-panel"
            onClick={() => {
              setSearchOpen((open) => !open);
              setMenuOpen(false);
            }}
          >
            <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.6" cy="8.6" r="5.8" /><path d="m13 13 4 4" /></svg>
            <span>Search</span>
          </button>
          <Link className="header-edition" href="/india/">India edition <span>↗</span></Link>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => {
              setMenuOpen((open) => !open);
              setSearchOpen(false);
            }}
          >
            <span></span><span></span>
          </button>
        </div>
      </div>

      {searchOpen && <SearchPanel stories={stories} onClose={closePanels} />}

      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <div className="mobile-nav-links">
            {NAV_ITEMS.map((item, index) => (
              <Link href={item.href} onClick={closePanels} key={item.href}>
                <span className="mobile-nav-number">0{index + 1}</span>
                <span>{item.label}</span>
                <span className="mobile-nav-arrow">↗</span>
              </Link>
            ))}
          </div>
          <p>Independent perspective. Useful context. Every day.</p>
        </nav>
      )}
    </header>
  );
}
