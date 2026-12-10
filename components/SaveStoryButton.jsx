'use client';

import { useEffect, useState } from "react";
import {
  readSavedStorySlugs,
  subscribeToSavedStories,
  toggleSavedStory,
} from "../lib/saved-stories";

export default function SaveStoryButton({ story, compact = false }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const refresh = () => {
      setSaved(readSavedStorySlugs().includes(story.slug));
    };

    refresh();
    return subscribeToSavedStories(refresh);
  }, [story.slug]);

  function handleToggle() {
    const next = toggleSavedStory(story.slug);
    setSaved(next.includes(story.slug));
  }

  return (
    <button
      className={`save-story-button ${compact ? "is-compact" : ""}`}
      type="button"
      onClick={handleToggle}
      aria-pressed={saved}
      aria-label={
        saved ? "Remove from reading list" : "Save to reading list"
      }
      title={saved ? "Saved to reading list" : "Save for later"}
    >
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <path d="M5 3.5h10v13l-5-3.2-5 3.2z" />
      </svg>
      {!compact && <span>{saved ? "Saved" : "Save"}</span>}
    </button>
  );
}
