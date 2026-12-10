import { localPath } from "../lib/site";

export default function StoryListItem({ story, index }) {
  return (
    <article className="story-list-item">
      <span className="list-index">0{index + 1}</span>
      <div>
        <div className="story-meta"><span>{story.category}</span><time dateTime={story.isoDate}>{story.date}</time></div>
        <h3><a href={localPath(`/story/${story.slug}/`)}>{story.title}</a></h3>
        <p>{story.deck}</p>
      </div>
      <a className="list-arrow" href={localPath(`/story/${story.slug}/`)} aria-label={`Read ${story.title}`}>↗</a>
    </article>
  );
}
