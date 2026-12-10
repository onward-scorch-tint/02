'use client';

import * as Dialog from "@radix-ui/react-dialog";
import { useMemo, useState } from "react";
import Link from "next/link";

export default function SearchPanel({ stories, onClose, topOffset = 72 }) {
  const [query, setQuery] = useState("");

  const matches = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);

    if (terms.length === 0) {
      return [];
    }

    return stories
      .map((story) => {
        const title = story.title.toLowerCase();
        const category = story.category.toLowerCase();
        const deck = story.deck.toLowerCase();
        const searchableText = `${title} ${category} ${deck}`;

        const score = terms.reduce((total, term) => {
          if (title.includes(term)) return total + 5;
          if (category.includes(term)) return total + 3;
          if (deck.includes(term)) return total + 1;
          return total;
        }, 0);

        return { ...story, score, searchableText };
      })
      .filter(
        (story) =>
          story.score > 0 &&
          terms.some((term) => story.searchableText.includes(term)),
      )
      .sort(
        (first, second) =>
          second.score - first.score ||
          second.isoDate.localeCompare(first.isoDate),
      )
      .slice(0, 8);
  }, [query, stories]);

  return (
    <Dialog.Root
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="search-overlay" />
        <Dialog.Content
          className="search-panel"
          id="site-search-panel"
          aria-describedby="site-search-description"
          style={{
            top: `${topOffset}px`,
            maxHeight: `calc(100dvh - ${topOffset}px)`,
          }}
        >
          <div className="search-panel-inner">
            <div className="search-panel-heading">
              <Dialog.Title className="search-title">
                Search Dayline
              </Dialog.Title>
              <Dialog.Description
                className="search-description"
                id="site-search-description"
              >
                Search stories, topics and desks
              </Dialog.Description>
            </div>

            <div className="search-input-wrap">
              <input
                id="site-search"
                type="search"
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="What do you want to understand?"
                aria-label="Search stories"
              />
              <Dialog.Close asChild>
                <button type="button" aria-label="Close search">
                  ×
                </button>
              </Dialog.Close>
            </div>

            <div className="search-hint">
              PRESS ESC TO CLOSE · CTRL / ⌘ + K TO SEARCH
            </div>

            {query.trim() && (
              <div className="search-results" aria-live="polite">
                {matches.length > 0 ? (
                  matches.map((story) => (
                    <Link
                      href={`/story/${story.slug}/`}
                      key={story.slug}
                      onClick={onClose}
                    >
                      <span>{story.category}</span>
                      <strong>{story.title}</strong>
                      <span
                        className="search-result-arrow"
                        aria-hidden="true"
                      >
                        ↗
                      </span>
                    </Link>
                  ))
                ) : (
                  <p>
                    No stories found. Try a broader topic or another keyword.
                  </p>
                )}
              </div>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
