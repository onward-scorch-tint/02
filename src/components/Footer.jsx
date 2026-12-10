import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-main">
        <a href="#top" className="brand footer-brand">forma<span>.</span></a>
        <p>Independent design practice<br />Working across places and disciplines.</p>
        <div className="footer-links">
          <a href="#work">Work</a>
          <a href="#approach">Approach</a>
          <a href="#capabilities">Capabilities</a>
          <a href="mailto:hello@forma.studio">Email <ArrowUpRight size={13} /></a>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© 2026 Forma Studio</span>
        <span>Designed with intent. Built with care.</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
