import { localPath, NAV_ITEMS } from "../lib/site";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-block">
          <a className="footer-wordmark" href={localPath("/")}>DAYLINE<span>.</span></a>
          <p>A clearer read on a changing world.</p>
        </div>
        <div className="footer-nav">
          <span className="footer-label">Explore</span>
          {NAV_ITEMS.map((item) => <a href={localPath(item.href)} key={item.href}>{item.label}</a>)}
        </div>
        <div className="footer-note">
          <span className="footer-label">Our approach</span>
          <p>Useful context over noise. Clear sourcing. Independent analysis built on reported facts.</p>
          <a href="https://github.com/onward-scorch-tint/02" target="_blank" rel="noreferrer">Publication project ↗</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Dayline</span>
        <span>News, read with context.</span>
        <a href={localPath("/")}>Back to top ↑</a>
      </div>
    </footer>
  );
}
