import { notFound } from "next/navigation";
import Link from "next/link";
import { SECTIONS } from "../../lib/site";
import { STORIES, getStoriesForSection } from "../../lib/stories";
import StoryCard from "../../components/StoryCard";
import StoryListItem from "../../components/StoryListItem";

export function generateStaticParams() {
  return Object.keys(SECTIONS).map((section) => ({ section }));
}

export async function generateMetadata({ params }) {
  const { section } = await params;
  const data = SECTIONS[section];
  if (!data) return {};
  return {
    title: data.title,
    description: data.description
  };
}

export default async function SectionPage({ params }) {
  const { section } = await params;
  const data = SECTIONS[section];
  if (!data) notFound();

  const stories = getStoriesForSection(section);
  const [featured, ...rest] = stories;
  if (!featured) notFound();

  return (
    <main id="main-content" className="container section-page">
      <div className="section-page-top">
        <div className="section-kicker"><span>THE DAYLINE DESKS</span><span>SECTION / {data.label.toUpperCase()}</span></div>
        <span className="eyebrow">{data.intro}</span>
        <h1>{data.title}<span>.</span></h1>
        <p>{data.description}</p>
      </div>

      <div className="section-feature-grid">
        <article className="section-feature">
          <Link href={`/story/${featured.slug}/`} className="section-feature-image">
            <img src={featured.image} alt={featured.imageAlt} fetchPriority="high" />
          </Link>
          <div className="story-meta"><span>{featured.category}</span><time dateTime={featured.isoDate}>{featured.date}</time><span>{featured.readingTime}</span></div>
          <h2><Link href={`/story/${featured.slug}/`}>{featured.title}</Link></h2>
          <p>{featured.deck}</p>
        </article>
        <aside className="section-side">
          <span className="eyebrow">IN THIS SECTION</span>
          {rest.map((story, index) => <StoryListItem story={story} index={index} key={story.slug} />)}
        </aside>
      </div>

      <div className="section-all-heading"><span>MORE FROM {data.label.toUpperCase()}</span><span>{stories.length} STORIES IN THIS EDITION</span></div>
      <div className="section-cards">
        {stories.map((story) => <StoryCard story={story} variant="compact" key={story.slug} />)}
      </div>
      <div className="section-endnote">
        <span>DAYLINE / {data.label.toUpperCase()}</span>
        <span>Facts first. Context always.</span>
      </div>
    </main>
  );
}
