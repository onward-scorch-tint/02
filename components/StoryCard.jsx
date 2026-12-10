import { localPath } from "../lib/site";

export default function StoryCard({ story, variant = "standard", showImage = true }) {
  return (
    <article className={`story-card story-card-${variant}`}>
      {showImage && (
        <a className="story-card-image" href={localPath(`/story/${story.slug}/`)} tabIndex="-1" aria-hidden="true">
          <img src={story.image} alt={story.imageAlt} loading="lazy" />
          <span className="image-category">{story.category}</span>
        </a>
      )}
      <div className="story-card-copy">
        <div className="story-meta">
          <a href={localPath(`/${story.categories[0]}/`)}>{story.category}</a>
          <time dateTime={story.isoDate}>{story.date}</time>
        </div>
        <h3><a href={localPath(`/story/${story.slug}/`)}>{story.title}</a></h3>
        <p>{story.deck}</p>
        <div className="card-footer">
          <span>{story.readingTime}</span>
          <a href={localPath(`/story/${story.slug}/`)} aria-label={`Read ${story.title}`}>Read story <span>↗</span></a>
        </div>
      </div>
    </article>
  );
}
