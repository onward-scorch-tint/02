'use client';

import * as Select from "@radix-ui/react-select";
import { useMemo, useState } from "react";
import StoryCard from "./StoryCard";

function SortSelect({ value, onChange }) {
  return (
    <Select.Root value={value} onValueChange={onChange}>
      <Select.Trigger className="section-sort" aria-label="Sort stories">
        <Select.Value />
        <Select.Icon aria-hidden="true">⌄</Select.Icon>
      </Select.Trigger>

      <Select.Portal>
        <Select.Content
          className="sort-select-content"
          position="popper"
          sideOffset={6}
        >
          <Select.Viewport>
            <Select.Item className="sort-select-item" value="newest">
              <Select.ItemText>Newest first</Select.ItemText>
              <Select.ItemIndicator>✓</Select.ItemIndicator>
            </Select.Item>
            <Select.Item className="sort-select-item" value="oldest">
              <Select.ItemText>Oldest first</Select.ItemText>
              <Select.ItemIndicator>✓</Select.ItemIndicator>
            </Select.Item>
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}

export default function SectionBrowser({ stories }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("newest");

  const filteredStories = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return stories
      .filter((story) =>
        `${story.title} ${story.deck} ${story.category}`
          .toLowerCase()
          .includes(normalizedQuery),
      )
      .sort((first, second) =>
        sort === "oldest"
          ? first.isoDate.localeCompare(second.isoDate)
          : second.isoDate.localeCompare(first.isoDate),
      );
  }, [stories, query, sort]);

  const hasQuery = query.trim().length > 0;

  return (
    <>
      <div className="section-tools">
        <label className="section-search">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="8.5" cy="8.5" r="5.7" />
            <path d="m12.8 12.8 4.1 4.1" />
          </svg>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filter stories in this section…"
            aria-label="Filter stories"
          />
        </label>

        <SortSelect value={sort} onChange={setSort} />
      </div>

      <div className="section-all-heading">
        <span>{hasQuery ? "SEARCH RESULTS" : "ALL STORIES"}</span>
        <span>
          {filteredStories.length} OF {stories.length} STORIES
        </span>
      </div>

      <div className="section-cards" aria-live="polite">
        {filteredStories.length > 0 ? (
          filteredStories.map((story) => (
            <StoryCard
              story={story}
              variant="compact"
              key={story.slug}
            />
          ))
        ) : (
          <div className="section-empty">
            No stories match that filter. Try another keyword.
          </div>
        )}
      </div>
    </>
  );
}
