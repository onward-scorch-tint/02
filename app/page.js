import Image from "next/image";
import Link from "next/link";
import StoryCard from "../components/StoryCard";
import StoryListItem from "../components/StoryListItem";
import { STORIES } from "../lib/stories";

export default function HomePage() {
  const [lead, ...rest] = STORIES;

  if (!lead) {
    return <main id="main-content" className="container" />;
  }

  const latest = rest.slice(0, 5);
  const india = STORIES.filter((story) =>
    story.categories.includes("india"),
  ).slice(0, 3);
  const world = STORIES.filter((story) =>
    story.categories.includes("world"),
  ).slice(0, 3);
  const ideas = STORIES.filter(
    (story) =>
      story.categories.includes("climate") ||
      story.categories.includes("technology"),
  ).slice(0, 3);

  return (
    <main id="main-content">
      <section className="container home-hero">
        <div className="section-kicker">
          <span>THE FRONT PAGE / {new Date().getFullYear()}</span>
          <strong>REPORTING · ANALYSIS · PERSPECTIVE</strong>
        </div>

        <div className="frontpage-mast">
          <h1>
            The world,
            <br />
            <em>in focus.</em>
          </h1>
          <p>
            Independent journalism for people who want to understand what
            happens next.
          </p>
        </div>

        <div className="lead-grid">
          <article className="lead-story">
            <Link className="lead-image" href={`/story/${lead.slug}/`}>
              <Image
                src={lead.image}
                alt={lead.imageAlt}
                fill
                priority
                sizes="(max-width: 760px) 100vw, (max-width: 1100px) 65vw, 850px"
              />
              <span className="lead-image-label">
                THE LEAD STORY <b aria-hidden="true">↗</b>
              </span>
              <span className="lead-image-credit">{lead.imageCredit}</span>
            </Link>

            <div className="lead-copy">
              <div className="story-meta">
                <Link href={`/${lead.categories[0]}/`}>{lead.category}</Link>
                <time dateTime={lead.isoDate}>{lead.date}</time>
                <span>{lead.readingTime}</span>
              </div>
              <h2>
                <Link href={`/story/${lead.slug}/`}>{lead.title}</Link>
              </h2>
              <p className="lead-deck">{lead.deck}</p>
              <div className="lead-byline">
                <span>DAYLINE ANALYSIS</span>
                <span>THE STORY BEHIND THE NUMBERS</span>
              </div>
            </div>
          </article>

          <aside className="front-rail" aria-label="Editor's briefing">
            <div className="rail-heading">
              <span>THE EDITOR’S BRIEFING</span>
              <span>01—03</span>
            </div>

            {rest.slice(0, 3).map((story, index) => (
              <article className="rail-story" key={story.slug}>
                <span className="rail-number">0{index + 1}</span>
                <Link
                  className="rail-image"
                  href={`/story/${story.slug}/`}
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <Image src={story.image} alt="" fill sizes="96px" />
                </Link>
                <div className="rail-copy">
                  <div className="story-meta">
                    <span>{story.category}</span>
                  </div>
                  <h3>
                    <Link href={`/story/${story.slug}/`}>{story.title}</Link>
                  </h3>
                  <span className="rail-read">
                    {story.date} · {story.readingTime}
                  </span>
                </div>
              </article>
            ))}

            <Link className="rail-all" href="/world/">
              Explore the world desk <span aria-hidden="true">↗</span>
            </Link>
          </aside>
        </div>
      </section>

      <section className="section-band">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">THE NEWSROOM / 01</span>
              <h2>What matters now.</h2>
            </div>
            <p>
              New reporting and useful perspective. Start with the stories
              shaping the conversation.
            </p>
          </div>

          <div className="latest-grid">
            {latest.slice(0, 3).map((story) => (
              <StoryCard story={story} key={story.slug} />
            ))}
          </div>

          <div className="latest-list">
            {latest.slice(3).map((story, index) => (
              <StoryListItem story={story} index={index} key={story.slug} />
            ))}
          </div>
        </div>
      </section>

      <section className="container desk-section">
        <div className="desk-heading">
          <div>
            <span className="eyebrow">02 / INDIA</span>
            <h2>Closer to home.</h2>
          </div>
          <Link href="/india/">Explore India coverage ↗</Link>
        </div>

        <div className="desk-grid">
          {india.map((story) => (
            <StoryCard
              story={story}
              variant="compact"
              key={story.slug}
            />
          ))}
        </div>
      </section>

      <section className="world-band">
        <div className="container">
          <div className="desk-heading">
            <div>
              <span className="eyebrow">03 / WORLD</span>
              <h2>Beyond borders.</h2>
            </div>
            <Link href="/world/">Go to the world desk ↗</Link>
          </div>

          <div className="world-grid">
            {world.map((story) => (
              <StoryCard
                story={story}
                variant="world"
                key={story.slug}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="container ideas-section">
        <div className="ideas-intro">
          <span className="eyebrow">04 / THE BIGGER PICTURE</span>
          <h2>
            Follow the forces.
            <br />
            <em>Understand the future.</em>
          </h2>
          <p>
            Some of the most important changes are not single-day headlines.
            Track the policies, technologies and investments reshaping everyday
            life.
          </p>
          <Link href="/climate/">Explore climate and technology ↗</Link>
        </div>

        <div className="ideas-list">
          {ideas.map((story, index) => (
            <article className="idea-item" key={story.slug}>
              <span>0{index + 1}</span>
              <Link
                className="idea-image"
                href={`/story/${story.slug}/`}
                tabIndex={-1}
                aria-hidden="true"
              >
                <Image
                  src={story.image}
                  alt=""
                  fill
                  sizes="(max-width: 760px) 76px, 96px"
                />
              </Link>
              <div>
                <div className="story-meta">
                  <span>{story.category}</span>
                  <time dateTime={story.isoDate}>{story.date}</time>
                </div>
                <h3>
                  <Link href={`/story/${story.slug}/`}>{story.title}</Link>
                </h3>
                <p>{story.deck}</p>
              </div>
              <Link
                href={`/story/${story.slug}/`}
                className="idea-arrow"
                aria-label={`Read ${story.title}`}
              >
                ↗
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="manifesto-band">
        <div className="container manifesto-inner">
          <h2>
            Less noise.
            <br />
            More understanding.
          </h2>
          <div>
            <p>
              Dayline is built around the question behind the headline. Follow
              the story, examine the sources and make up your own mind.
            </p>
            <Link href="/india/">
              Read today’s edition <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
