import { notFound } from "next/navigation";
import { STORIES, getRelatedStories, getStory } from "../../../lib/stories";
import { localPath } from "../../../lib/site";
import StoryCard from "../../../components/StoryCard";

export function generateStaticParams() {
  return STORIES.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) return {};
  return {
    title: story.title,
    description: story.deck,
    openGraph: {
      title: story.title,
      description: story.deck,
      images: [story.image]
    }
  };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) notFound();
  const related = getRelatedStories(story, 3);

  return (
    <main className="container article-page">
      <div className="article-breadcrumb">
        <a href={localPath("/")}>HOME</a><span>/</span><a href={localPath(`/${story.categories[0]}/`)}>{story.category.toUpperCase()}</a><span>/</span><span>THE STORY</span>
      </div>

      <article>
        <header className="article-header">
          <div className="story-meta"><a href={localPath(`/${story.categories[0]}/`)}>{story.category}</a><time dateTime={story.isoDate}>{story.date}</time><span>{story.readingTime}</span></div>
          <h1>{story.title}</h1>
          <p className="article-deck">{story.deck}</p>
          <div className="article-byline"><span>BY <strong>{story.byline}</strong></span><span>DAYLINE / EDITORIAL</span></div>
        </header>

        <figure className="article-hero-image">
          <img src={story.image} alt={story.imageAlt} fetchPriority="high" />
          <figcaption>{story.imageCredit}</figcaption>
        </figure>

        <div className="article-body-layout">
          <aside className="article-side-note">
            <span className="eyebrow">THE CONTEXT</span>
            <p>{story.deck}</p>
            <div className="side-rule"></div>
            <span className="eyebrow">READING TIME</span>
            <strong>{story.readingTime}</strong>
            <div className="side-rule"></div>
            <span className="eyebrow">SOURCE</span>
            <a href={story.sourceUrl} target="_blank" rel="noreferrer">{story.sourceName} ↗</a>
            <small>{story.sourceDate}</small>
          </aside>

          <div className="article-copy">
            <p className="article-intro">{story.deck}</p>
            {story.body.map((section) => (
              <section className="article-section" key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                {section.bullets && (
                  <ul>{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>
                )}
              </section>
            ))}
            <div className="article-source-note">
              <span className="eyebrow">SOURCES & NOTES</span>
              <p>{story.sourceNote}</p>
              <a href={story.sourceUrl} target="_blank" rel="noreferrer">Read the original source at {story.sourceName} ↗</a>
            </div>
          </div>
        </div>
      </article>

      <section className="related-section">
        <div className="section-heading"><div><span className="eyebrow">KEEP READING</span><h2>More perspective<span>.</span></h2></div><a href={localPath("/")}>Back to the front page ↗</a></div>
        <div className="related-grid">{related.map((item) => <StoryCard story={item} variant="compact" key={item.slug} />)}</div>
      </section>
    </main>
  );
}
