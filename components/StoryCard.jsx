import Link from "next/link";
import { localPath } from "../lib/site";

export default function StoryCard({ story, variant = "standard", showImage = true }) {
  return (
    <article className={\`story-card story-card-\${variant}\`}>
      {showImage && (
        <Link className="story-card-image" href={\`/story/\${story.slug}/\`} tabIndex="-1" aria-hidden="true">
          <img src={story.image} alt={story.imageAlt} loading="lazy" />
          <span className="image-category">{story.category}</span>
          <span className="image-open" aria-hidden="true">↗</span>
        </Link>
      )}
      <div className="story-card-copy">
        <div className="story-meta">
          <Link href={\`/\${story.categories[0]}/\`}>{story.category}</Link>
          <time dateTime={story.isoDate}>{story.date}</time>
        </div>
        <h3><Link href={\`/story/\${story.slug}/\`}>{story.title}</Link></h3>
        <p>{story.deck}</p>
        <div className="card-footer">
          <span>{story.readingTime}</span>
          <Link href={\`/story/\${story.slug}/\`} aria-label={\`Read \${story.title}\`}>Read story <span>↗</span></Link>
        </div>
      </div>
    </article>
  );
}
