import { localPath } from "../lib/site";

export default function BreakingBar({ story }) {
  return (
    <div className="breaking-bar">
      <div className="breaking-label">THE BRIEF</div>
      <div className="breaking-copy">
        <span className="breaking-dot"></span>
        <span>Today’s focus</span>
        <a href={localPath(`/story/${story.slug}/`)}>{story.title}</a>
      </div>
      <div className="breaking-date">10 DECEMBER 2026</div>
    </div>
  );
}
