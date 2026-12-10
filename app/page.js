import { STORIES } from "../lib/stories";
import { localPath } from "../lib/site";
import StoryCard from "../components/StoryCard";
import StoryListItem from "../components/StoryListItem";

export default function HomePage() {
  const [lead, ...rest] = STORIES;
  const latest = rest.slice(0, 5);
  const india = STORIES.filter((story) => story.categories.includes("india")).slice(0, 3);
  const world = STORIES.filter((story) => story.categories.includes("world")).slice(0, 3);
  const ideas = STORIES.filter((story) => story.categories.includes("climate") || story.categories.includes("technology")).slice(0, 3);

  return (
    <main>
      <section className="container home-hero">
        <div className="section-kicker">
          <span>THE FRONT PAGE</span>
          <span>REPORTING · ANALYSIS · PERSPECTIVE</span>
        </div>

        <div className="lead-grid">
          <article className="lead-story">
            <a className="lead-image" href={localPath(`/story/${lead.slug}/`)}>
              <img src={lead.image} alt={lead.imageAlt} fetchPriority="high" />
              <span className="lead-image-label">THE BIG STORY <b>↗</b></span>
              <span className="lead-image-credit">{lead.imageCredit}</span>
            </a>
            <div className="lead-copy">
              <div className="story-meta"><a href={localPath("/india/")}>INDIA</a><time dateTime={lead.isoDate}>{lead.date}</time><span>{lead.readingTime}</span></div>
              <h1><a href={localPath(`/story/${lead.slug}/`)}>{lead.title}</a></h1>
              <p className="lead-deck">{lead.deck}</p>
              <div className="lead-byline"><span>DAYLINE ANALYSIS</span><span>THE ECONOMY, BEYOND THE HEADLINE</span></div>
            </div>
          </article>

          <aside className="front-rail">
            <div className="rail-heading"><span>THE EDITOR’S PICKS</span><span>01—03</span></div>
            {rest.slice(0, 3).map((story, index) => (
              <article className="rail-story" key={story.slug}>
                <span className="rail-number">0{index + 1}</span>
                <div className="rail-image"><a href={localPath(`/story/${story.slug}/`)}><img src={story.image} alt={story.imageAlt} loading="lazy" /></a></div>
                <div className="rail-copy">
                  <div className="story-meta"><span>{story.category}</span><time dateTime={story.isoDate}>{story.date}</time></div>
                  <h2><a href={localPath(`/story/${story.slug}/`)}>{story.title}</a></h2>
                  <span className="rail-read">{story.readingTime}</span>
                </div>
              </article>
            ))}
            <a className="rail-all" href={localPath("/world/")}>Explore the world desk <span>↗</span></a>
          </aside>
        </div>
      </section>

      <section className="latest-section">
        <div className="container">
          <div className="section-heading">
            <div><span className="eyebrow">THE NEWSROOM</span><h2>Latest stories<span>.</span></h2></div>
            <p>What matters now, with the context to understand why.</p>
          </div>
          <div className="latest-grid">
            {latest.slice(0, 3).map((story) => <StoryCard story={story} key={story.slug} />)}
          </div>
          <div className="latest-list">
            {latest.slice(3).map((story, index) => <StoryListItem story={story} index={index} key={story.slug} />)}
          </div>
        </div>
      </section>

      <section className="container desk-section">
        <div className="desk-heading">
          <div><span className="eyebrow">01 / INDIA</span><h2>Closer to home<span>.</span></h2></div>
          <a href={localPath("/india/")}>All India coverage ↗</a>
        </div>
        <div className="desk-grid">
          {india.map((story) => <StoryCard story={story} key={story.slug} variant="compact" />)}
        </div>
      </section>

      <section className="world-band">
        <div className="container">
          <div className="desk-heading">
            <div><span className="eyebrow">02 / WORLD</span><h2>Beyond the headline<span>.</span></h2></div>
            <a href={localPath("/world/")}>Go to the world desk ↗</a>
          </div>
          <div className="world-grid">
            {world.map((story) => <StoryCard story={story} key={story.slug} variant="world" />)}
          </div>
        </div>
      </section>

      <section className="container ideas-section">
        <div className="ideas-intro">
          <span className="eyebrow">03 / IDEAS THAT SHAPE TOMORROW</span>
          <h2>Energy. Water.<br /><em>What comes next.</em></h2>
          <p>Long-term change rarely arrives as a single headline. Follow the policies, technologies and investments shaping what happens next.</p>
          <a href={localPath("/climate/")}>Explore climate coverage ↗</a>
        </div>
        <div className="ideas-list">
          {ideas.map((story, index) => (
            <article className="idea-item" key={story.slug}>
              <span>0{index + 1}</span>
              <div className="idea-image"><a href={localPath(`/story/${story.slug}/`)}><img src={story.image} alt={story.imageAlt} loading="lazy" /></a></div>
              <div><div className="story-meta"><span>{story.category}</span><time dateTime={story.isoDate}>{story.date}</time></div><h3><a href={localPath(`/story/${story.slug}/`)}>{story.title}</a></h3><p>{story.deck}</p></div>
              <a href={localPath(`/story/${story.slug}/`)} className="idea-arrow" aria-label={`Read ${story.title}`}>↗</a>
            </article>
          ))}
        </div>
      </section>

      <section className="newsletter-band">
        <div className="container newsletter-inner">
          <div><span className="eyebrow">THE DAYLINE VIEW</span><h2>Less noise.<br /><em>More understanding.</em></h2></div>
          <div><p>A publication built around the question behind the headline. Follow the stories, check the sources and make up your own mind.</p><a href={localPath("/india/")}>Start with today’s edition <span>↗</span></a></div>
        </div>
      </section>
    </main>
  );
}
