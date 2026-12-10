import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SectionBrowser from "../../components/SectionBrowser";
import StoryListItem from "../../components/StoryListItem";
import { SECTIONS } from "../../lib/site";
import { getStoriesForSection } from "../../lib/stories";

export function generateStaticParams() {
  return Object.keys(SECTIONS).map((section) => ({ section }));
}

export async function generateMetadata({ params }) {
  const { section } = await params;
  const data = SECTIONS[section];

  if (!data) {
    return {};
  }

  return {
    title: data.title,
    description: data.description,
  };
}

export default async function SectionPage({ params }) {
  const { section } = await params;
  const data = SECTIONS[section];

  if (!data) {
    notFound();
  }

  const stories = getStoriesForSection(section);
  const [featured, ...rest] = stories;

  if (!featured) {
    notFound();
  }

  return (
    <main id="main-content" className="container section-page">
      <div className="section-page-top">
        <div className="section-kicker">
          <span>THE DAYLINE DESKS</span>
          <strong>SECTION / {data.label.toUpperCase()}</strong>
        </div>
        <span className="eyebrow">{data.intro}</span>
        <h1>
          {data.title}
          <span>.</span>
        </h1>
        <p>{data.description}</p>
      </div>

      <div className="section-feature-grid">
        <article className="section-feature">
          <Link
            href={`/story/${featured.slug}/`}
            className="section-feature-image"
          >
            <Image
              src={featured.image}
              alt={featured.imageAlt}
              fill
              priority
              sizes="(max-width: 760px) 100vw, 65vw"
            />
          </Link>
          <div className="story-meta">
            <span>{featured.category}</span>
            <time dateTime={featured.isoDate}>{featured.date}</time>
            <span>{featured.readingTime}</span>
          </div>
          <h2>
            <Link href={`/story/${featured.slug}/`}>{featured.title}</Link>
          </h2>
          <p>{featured.deck}</p>
        </article>

        <aside className="section-side">
          <span className="eyebrow">MORE FROM THIS DESK</span>
          {rest.map((story, index) => (
            <StoryListItem story={story} index={index} key={story.slug} />
          ))}
        </aside>
      </div>

      <SectionBrowser stories={stories} />

      <div className="section-endnote">
        <span>DAYLINE / {data.label.toUpperCase()}</span>
        <span>FACTS FIRST. CONTEXT ALWAYS.</span>
      </div>
    </main>
  );
}
