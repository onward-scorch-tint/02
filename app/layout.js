import "@fontsource-variable/source-sans-3";
import "@fontsource-variable/source-serif-4";
import "./globals.css";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import BreakingBar from "../components/BreakingBar";
import { STORIES } from "../lib/stories";
import { EDITION_DATE } from "../lib/site";
export const metadata={metadataBase:new URL("https://onward-scorch-tint.github.io/02/"),title:{default:"Dayline — Independent journalism, with context",template:"%s — Dayline"},description:"Independent reporting and clear analysis on India, world affairs, business, climate and technology.",openGraph:{type:"website",siteName:"Dayline",title:"Dayline — Independent journalism, with context",description:"Independent reporting and clear analysis on India and the world."}};
export default function RootLayout({children}){const stories=STORIES.map(({slug,title,deck,category,categories,date,isoDate,readingTime})=>({slug,title,deck,category,categories,date,isoDate,readingTime}));return <html lang="en" suppressHydrationWarning><head><meta name="theme-color" content="#f4f2ec"/><meta name="viewport" content="width=device-width, initial-scale=1"/></head><body><a className="skip-link" href="#main-content">Skip to content</a><div className="edition-strip"><span><i className="edition-live-dot"/> DAYLINE / INDEPENDENT JOURNALISM</span><span>{EDITION_DATE.toUpperCase()}</span><span>THE DAILY EDITION <b>NO. 01</b></span></div><SiteHeader stories={stories}/><BreakingBar story={STORIES[0]}/>{children}<SiteFooter/></body></html>}
