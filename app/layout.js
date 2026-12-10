import { DM_Mono, Source_Sans_3, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import BreakingBar from "../components/BreakingBar";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { EDITION_DATE } from "../lib/site";
import { STORIES } from "../lib/stories";

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  display: "swap",
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://onward-scorch-tint.github.io/02/"),
  title: {
    default: "Dayline — Independent journalism, with context",
    template: "%s — Dayline",
  },
  description:
    "Independent reporting and clear analysis on India, world affairs, business, climate and technology.",
  openGraph: {
    type: "website",
    siteName: "Dayline",
    title: "Dayline — Independent journalism, with context",
    description:
      "Independent reporting and clear analysis on India and the world.",
  },
};

export const viewport = {
  themeColor: "#f8f8f6",
};

export default function RootLayout({ children }) {
  const searchStories = STORIES.map(
    ({ slug, title, deck, category, categories, date, isoDate, readingTime }) => ({
      slug,
      title,
      deck,
      category,
      categories,
      date,
      isoDate,
      readingTime,
    }),
  );

  return (
    <html
      lang="en"
      className={`${sourceSans.variable} ${sourceSerif.variable} ${dmMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>

        <div className="edition-strip">
          <span>
            <i className="edition-live-dot" aria-hidden="true" />
            DAYLINE / INDEPENDENT JOURNALISM
          </span>
          <span>{EDITION_DATE.toUpperCase()}</span>
          <span>
            THE DAILY EDITION <b>NO. 01</b>
          </span>
        </div>

        <SiteHeader stories={searchStories} />
        <BreakingBar story={STORIES[0]} />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
