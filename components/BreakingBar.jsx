import Link from "next/link";

export default function BreakingBar({ story }) {
  return (
    <div className="breaking-bar">
      <div className="breaking-label"><span className="breaking-pulse"></span> THE BRIEF</div>
      <div className="breaking-copy">
        <span className="breaking-context">Today’s focus</span>
        <Link href={\`/story/\${story.slug}/\`}>{story.title}</Link>
      </div>
      <div className="breaking-date">10 DECEMBER 2026</div>
    </div>
  );
}
