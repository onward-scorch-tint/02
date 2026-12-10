'use client';

import { useEffect, useState } from "react";
import Link from "next/link";
import StoryCard from "./StoryCard";
import {
  readSavedStorySlugs,
  subscribeToSavedStories,
} from "../lib/saved-stories";

export default function SavedStories({ stories }) {
  const [savedSlugs, setSavedSlugs] = useState([]);

  useEffect(() => {
    const refresh = () => setSavedSlugs(readSavedStorySlugs());

    refresh();
    return subscribeToSavedStories(refresh);
  }, []);

  const savedStories = savedSlugs
    .map((slug) => stories.find((story) => story.slug === slug))
    .filter(Boolean);

  return (
    <main id="main-content" className="container saved-page">
      <div className="saved-page-head">
        <div>
          <span className="eyebrow">YOUR PERSONAL LIBRARY</span>
          <h1>
            Reading list<span>.</span>
          </h1>
        </div>
        <p>
          Stories saved on this device. Your list stays private and is stored
          locally in this browser.
        </p>
      </div>

      {savedStories.length > 0 ? (
        <div className="saved-grid">
          {savedStories.map((story) => (
            <StoryCard
              story={story}
              variant="compact"
              key={story.slug}
            />
          ))}
        </div>
      ) : (
        <div className="saved-empty">
          <h2>Nothing saved. Yet.</h2>
          <p>
            Use the bookmark control on any story to keep it here for later.
          </p>
          <Link href="/">Explore the front page ↗</Link>
        </div>
      )}
    </main>
  );
}
