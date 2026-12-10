import Image from "next/image";
import Link from "next/link";
import SaveStoryButton from "./SaveStoryButton";

export default function StoryCard({
  story,
  variant = "standard",
  showImage = true,
}) {
  return (
    <article className={`story-card story-card-${variant}`}>
      {showImage && (
        <Link
          className="story-card-image"
          href={`/story/${story.slug}/`}
          tabIndex={-1}
          aria-hidden="true"
        >
          <Image
            src={story.image}
            alt=""
            fill
            sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 400px"
          />
          <span className="image-category">{story.category}</span>
          <span className="image-open" aria-hidden="true">
            ↗
          </span>
        </Link>
      )}

      <div className="story-card-copy">
        <div className="story-meta">
          <Link href={`/${story.categories[0]}/`}>{story.category}</Link>
          <time dateTime={story.isoDate}>{story.date}</time>
        </div>

        <h3>
          <Link href={`/story/${story.slug}/`}>{story.title}</Link>
        </h3>
        <p>{story.deck}</p>

        <div className="card-footer">
          <span>{story.readingTime}</span>
          <div>
            <SaveStoryButton story={story} compact />
            <Link href={`/story/${story.slug}/`}>
              Read story <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
