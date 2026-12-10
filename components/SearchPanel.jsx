'use client';

import { useMemo, useState } from "react";
import Link from "next/link";

export default function SearchPanel({ stories, onClose }) {
  const [query, setQuery] = useState("");
  const matches = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return [];
    return stories
      .filter((story) => \`\${story.title} \${story.deck} \${story.category}\`.toLowerCase().includes(term))
      .slice(0, 5);
  }, [query, stories]);

  return (
    <div className="search-panel" id="site-search-panel">
      <div className="search-panel-inner">
        <div className="search-panel-heading">
          <label htmlFor="site-search">Search the edition</label>
          <span>Find a story or subject</span>
        </div>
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
              <Link href={\`/story/\${story.slug}/\`} key={story.slug} onClick={onClose}>
                <span>{story.category}</span>
                <strong>{story.title}</strong>
                <span className="search-result-arrow">↗</span>
              </Link>
            )) : <p>No stories match that search. Try another topic.</p>}
          </div>
        )}
      </div>
    </div>
  );
}
