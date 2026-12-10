'use client';

import { useState } from "react";
import { localPath, NAV_ITEMS } from "../lib/site";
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
        <a className="wordmark" href={localPath("/")} aria-label="Dayline home">
          DAYLINE<span className="wordmark-period">.</span>
          <span className="wordmark-note">THE DAILY EDITION</span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <a href={localPath(item.href)} key={item.href}>{item.label}</a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="search-toggle"
            type="button"
            aria-expanded={searchOpen}
            onClick={() => {
              setSearchOpen((open) => !open);
              setMenuOpen(false);
            }}
          >
            <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.6" cy="8.6" r="5.8" /><path d="m13 13 4 4" /></svg>
            <span>Search</span>
          </button>
          <a className="header-edition" href={localPath("/india/")}>THE INDIA EDITION <span>↗</span></a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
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
              <a href={localPath(item.href)} onClick={closePanels} key={item.href}>
                <span className="mobile-nav-number">0{index + 1}</span>
                <span>{item.label}</span>
                <span className="mobile-nav-arrow">↗</span>
              </a>
            ))}
          </div>
          <p>Independent perspective. Useful context. Every day.</p>
        </nav>
      )}
    </header>
  );
}
