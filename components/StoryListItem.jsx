import Link from "next/link";
import SaveStoryButton from "./SaveStoryButton";

export default function StoryListItem({ story, index = 0 }) {
  return (
    <article className="story-list-item">
      <span className="list-index">0{index + 1}</span>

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

      <div className="list-arrow">
        <SaveStoryButton story={story} compact />
        <Link
          href={`/story/${story.slug}/`}
          aria-label={`Read ${story.title}`}
        >
          ↗
        </Link>
      </div>
    </article>
  );
}
