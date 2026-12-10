import "./globals.css";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import BreakingBar from "../components/BreakingBar";
import { STORIES } from "../lib/stories";

export const metadata = {
  metadataBase: new URL("https://onward-scorch-tint.github.io/02/"),
  title: {
    default: "Dayline — A clearer read on a changing world",
    template: "%s — Dayline"
  },
  description: "News, analysis and useful context on India, world affairs, business, climate and technology.",
  openGraph: {
    type: "website",
    siteName: "Dayline",
    title: "Dayline — A clearer read on a changing world",
    description: "News, analysis and useful context on India and the world."
  }
};

export default function RootLayout({ children }) {
  const leadStory = STORIES[0];
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Newsreader:opsz,wght@6..72,400;6..72,500;6..72,600&display=swap" rel="stylesheet" />
        <meta name="theme-color" content="#f4f2ec" />
      </head>
      <body>
        <div className="edition-strip">
          <span>INDEPENDENT JOURNALISM</span>
          <span>THURSDAY, 10 DECEMBER 2026</span>
          <span>ISSUE NO. 01 <i>●</i></span>
        </div>
        <SiteHeader stories={STORIES.map(({ slug, title, deck, category }) => ({ slug, title, deck, category }))} />
        <BreakingBar story={leadStory} />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
