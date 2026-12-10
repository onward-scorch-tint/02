'use client';

import { useMemo, useState } from "react";
import { localPath } from "../lib/site";

export default function SearchPanel({ stories, onClose }) {
  const [query, setQuery] = useState("");
  const matches = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return [];
    return stories
      .filter((story) => `${story.title} ${story.deck} ${story.category}`.toLowerCase().includes(term))
      .slice(0, 5);
  }, [query, stories]);

  return (
    <div className="search-panel">
      <div className="search-panel-inner">
        <label htmlFor="site-search">Search Dayline</label>
        <div className="search-input-wrap">
          <input
            id="site-search"
            type="search"
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try “climate finance” or “India”"
          />
          <button type="button" onClick={onClose} aria-label="Close search">×</button>
        </div>
        {query.trim() && (
          <div className="search-results" aria-live="polite">
            {matches.length ? matches.map((story) => (
              <a href={localPath(`/story/${story.slug}/`)} key={story.slug} onClick={onClose}>
                <span>{story.category}</span>
                <strong>{story.title}</strong>
                <span className="search-result-arrow">↗</span>
              </a>
            )) : <p>No stories match that search. Try another topic.</p>}
          </div>
        )}
      </div>
    </div>
  );
}
