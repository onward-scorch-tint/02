import Link from "next/link";
import { EDITION_DATE } from "../lib/site";

export default function BreakingBar({ story }) {
  if (!story) {
    return null;
  }

  return (
    <div className="breaking-bar" aria-label="Today's news brief">
      <div className="breaking-label">
        <span className="breaking-pulse" aria-hidden="true" />
        THE BRIEF
      </div>
      <div className="breaking-copy">
        <span className="breaking-context">In focus today</span>
        <Link href={`/story/${story.slug}/`}>{story.title}</Link>
      </div>
      <div className="breaking-date">{EDITION_DATE.toUpperCase()}</div>
    </div>
  );
}
