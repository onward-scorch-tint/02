'use client';

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "../lib/site";
import SearchPanel from "./SearchPanel";

function SearchIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="8.5" cy="8.5" r="5.7" />
      <path d="m12.8 12.8 4.1 4.1" />
    </svg>
  );
}

function ThemeIcon({ dark }) {
  return dark ? (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="3.4" />
      <path d="M10 1.5v2M10 16.5v2M1.5 10h2m13 0h2M4 4l1.4 1.4m9.2 9.2L16 16M16 4l-1.4 1.4M5.4 14.6 4 16" />
    </svg>
  ) : (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M16.8 12.2A7.3 7.3 0 0 1 7.8 3.2 7.5 7.5 0 1 0 16.8 12.2Z" />
    </svg>
  );
}

export default function SiteHeader({ stories }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [searchTop, setSearchTop] = useState(104);

  useEffect(() => {
    let next = false;

    try {
      const savedTheme = window.localStorage.getItem("dayline:theme");
      next = savedTheme
        ? savedTheme === "dark"
        : window.matchMedia("(prefers-color-scheme: dark)").matches;
    } catch {
      next = window.matchMedia("(prefers-color-scheme: dark)").matches;
    }

    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!searchOpen) {
      return;
    }

    function syncSearchPosition() {
      const header = document.querySelector(".site-header");

      if (header) {
        setSearchTop(Math.max(0, header.getBoundingClientRect().bottom));
      }
    }

    syncSearchPosition();
    window.addEventListener("scroll", syncSearchPosition, { passive: true });
    window.addEventListener("resize", syncSearchPosition);

    return () => {
      window.removeEventListener("scroll", syncSearchPosition);
      window.removeEventListener("resize", syncSearchPosition);
    };
  }, [searchOpen]);

  useEffect(() => {
    function handleKeyDown(event) {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        setSearchOpen(true);
        setMenuOpen(false);
      }

      if (event.key === "Escape") {
        setSearchOpen(false);
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  function toggleSearch() {
    if (!searchOpen) {
      const header = document.querySelector(".site-header");

      if (header) {
        setSearchTop(Math.max(0, header.getBoundingClientRect().bottom));
      }
    }

    setSearchOpen((open) => !open);
    setMenuOpen(false);
  }

  function closePanels() {
    setMenuOpen(false);
    setSearchOpen(false);
  }

  function toggleTheme() {
    const next = !dark;

    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";

    try {
      window.localStorage.setItem("dayline:theme", next ? "dark" : "light");
    } catch {
      // The theme still works for the current page when storage is unavailable.
    }
  }

  function isActive(href) {
    return href === "/"
      ? pathname === "/"
      : pathname.startsWith(href);
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link
          className="wordmark"
          href="/"
          aria-label="Dayline home"
          onClick={closePanels}
        >
          <span className="wordmark-mark">d</span>
          <span className="wordmark-type">
            dayline<span className="wordmark-period">.</span>
          </span>
          <span className="wordmark-note">INDEPENDENT JOURNALISM</span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <Link
              href={item.href}
              key={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="search-toggle"
            type="button"
            aria-expanded={searchOpen}
            aria-controls="site-search-panel"
            onClick={toggleSearch}
          >
            <SearchIcon />
            <span>Search</span>
          </button>

          <button
            className="icon-button"
            type="button"
            onClick={toggleTheme}
            aria-label={
              dark ? "Switch to light theme" : "Switch to dark theme"
            }
            aria-pressed={dark}
          >
            <ThemeIcon dark={dark} />
          </button>

          <Link className="header-edition" href="/saved/">
            Reading list <span aria-hidden="true">↗</span>
          </Link>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => {
              setMenuOpen((open) => !open);
              setSearchOpen(false);
            }}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      {searchOpen && (
        <SearchPanel stories={stories} onClose={closePanels} topOffset={searchTop} />
      )}

      {menuOpen && (
        <nav
          className="mobile-nav"
          id="mobile-navigation"
          aria-label="Mobile navigation"
        >
          <div className="mobile-nav-links">
            {NAV_ITEMS.map((item, index) => (
              <Link
                href={item.href}
                onClick={closePanels}
                key={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                <span className="mobile-nav-number">0{index + 1}</span>
                <span>{item.label}</span>
                <span className="mobile-nav-arrow" aria-hidden="true">
                  ↗
                </span>
              </Link>
            ))}
            <Link href="/saved/" onClick={closePanels}>
              <span className="mobile-nav-number">06</span>
              <span>Reading list</span>
              <span className="mobile-nav-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          </div>
          <p>Independent perspective. Useful context. Every day.</p>
        </nav>
      )}
    </header>
  );
}
