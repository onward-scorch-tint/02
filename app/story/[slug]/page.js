import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReadingProgress from "../../../components/ReadingProgress";
import StoryActions from "../../../components/StoryActions";
import StoryCard from "../../../components/StoryCard";
import { getRelatedStories, getStory, STORIES } from "../../../lib/stories";

export function generateStaticParams() {
  return STORIES.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const story = getStory(slug);

  if (!story) {
    return {};
  }

  return {
    title: story.title,
    description: story.deck,
    openGraph: {
      title: story.title,
      description: story.deck,
      images: [story.image],
    },
  };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const story = getStory(slug);

  if (!story) {
    notFound();
  }

  const related = getRelatedStories(story, 3);

  return (
    <main id="main-content" className="container article-page">
      <ReadingProgress />

      <div className="article-breadcrumb">
        <Link href="/">FRONT PAGE</Link>
        <span>/</span>
        <Link href={`/${story.categories[0]}/`}>
          {story.category.toUpperCase()}
        </Link>
        <span>/</span>
        <span>THE STORY</span>
      </div>

      <article>
        <header className="article-header">
          <div className="story-meta">
            <Link href={`/${story.categories[0]}/`}>
              {story.category}
            </Link>
            <time dateTime={story.isoDate}>{story.date}</time>
            <span>{story.readingTime}</span>
          </div>
          <h1>{story.title}</h1>
          <p className="article-deck">{story.deck}</p>
          <div className="article-byline">
            <span>
              BY <strong>{story.byline}</strong>
            </span>
            <span>DAYLINE / EDITORIAL</span>
          </div>
        </header>

        <figure className="article-hero-image">
          <Image
            src={story.image}
            alt={story.imageAlt}
            fill
            priority
            sizes="100vw"
          />
          <figcaption>{story.imageCredit}</figcaption>
        </figure>

        <StoryActions story={story} />

        <div className="article-body-layout">
          <aside className="article-side-note">
            <span className="eyebrow">THE CONTEXT</span>
            <p>{story.deck}</p>
            <div className="side-rule" />
            <span className="eyebrow">READING TIME</span>
            <strong>{story.readingTime}</strong>
            <div className="side-rule" />
            <span className="eyebrow">ORIGINAL REPORT</span>
            <a
              href={story.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {story.sourceName} ↗
            </a>
            <small>{story.sourceDate}</small>
          </aside>

          <div className="article-copy">
            <p className="article-intro">{story.deck}</p>

            {story.body.map((section, index) => (
              <section
                className="article-section"
                id={`section-${index + 1}`}
                key={section.heading}
              >
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph, paragraphIndex) => (
                  <p key={paragraphIndex}>{paragraph}</p>
                ))}
                {section.bullets?.length > 0 && (
                  <ul>
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="article-source-note">
              <span className="eyebrow">SOURCES &amp; NOTES</span>
              <p>{story.sourceNote}</p>
              <a
                href={story.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Read the original source at {story.sourceName} ↗
              </a>
            </div>
          </div>
        </div>
      </article>

      <section className="related-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">KEEP READING</span>
            <h2>More perspective.</h2>
          </div>
          <Link href="/">Back to the front page ↗</Link>
        </div>
        <div className="related-grid">
          {related.map((relatedStory) => (
            <StoryCard
              story={relatedStory}
              variant="compact"
              key={relatedStory.slug}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
