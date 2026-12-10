import Link from "next/link";
import { NAV_ITEMS } from "../lib/site";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-block">
          <Link className="footer-wordmark" href="/">
            dayline<span>.</span>
          </Link>
          <p>Independent journalism, with context.</p>
          <span className="footer-manifesto">
            FACTS FIRST. CONTEXT ALWAYS.
          </span>
        </div>

        <nav className="footer-nav" aria-label="Explore the desks">
          <span className="footer-label">Explore the desks</span>
          {NAV_ITEMS.map((item) => (
            <Link href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
          <Link href="/saved/">Your reading list</Link>
        </nav>

        <div className="footer-note">
          <span className="footer-label">Our editorial promise</span>
          <p>
            Useful context over noise. Clear sourcing. Independent analysis
            built on reported facts.
          </p>
          <a
            href="https://github.com/onward-scorch-tint/02"
            target="_blank"
            rel="noopener noreferrer"
          >
            Publication project <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Dayline</span>
        <span>News, read with context.</span>
        <Link href="/">Back to the front page ↑</Link>
      </div>
    </footer>
  );
}
