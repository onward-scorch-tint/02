'use client';

import { useEffect, useRef, useState } from "react";
import SaveStoryButton from "./SaveStoryButton";

export default function StoryActions({ story }) {
  const [size, setSize] = useState("normal");
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef(null);

  useEffect(() => {
    return () => {
      window.clearTimeout(copyTimer.current);
    };
  }, []);

  function changeSize(nextSize) {
    setSize(nextSize);
    document
      .querySelector(".article-copy")
      ?.setAttribute("data-size", nextSize);
  }

  async function shareStory() {
    const url = window.location.href;

    try {
      if (navigator.share) {
        await navigator.share({
          title: story.title,
          text: story.deck,
          url,
        });
        return;
      }

      if (!navigator.clipboard?.writeText) {
        return;
      }

      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Sharing can be cancelled by the reader or blocked by the browser.
    }
  }

  return (
    <div className="article-tools-wrap">
      <div className="article-tools">
        <div className="article-tools-left">
          <SaveStoryButton story={story} />

          <button
            className="tool-button"
            type="button"
            onClick={shareStory}
            aria-label="Share this story"
          >
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <circle cx="15" cy="4" r="2.2" />
              <circle cx="5" cy="10" r="2.2" />
              <circle cx="15" cy="16" r="2.2" />
              <path d="m7 9 6-4M7 11l6 4" />
            </svg>
            <span className="tool-label">{copied ? "Copied" : "Share"}</span>
          </button>

          <button
            className="tool-button"
            type="button"
            onClick={() => window.print()}
          >
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M5 7V2.5h10V7M5 14H3V8h14v6h-2M5 11h10v6.5H5z" />
            </svg>
            <span className="tool-label">Print</span>
          </button>
        </div>

        <div className="article-tools-right" aria-label="Text size">
          <span className="tool-label">TEXT</span>
          <button
            className="tool-button"
            type="button"
            aria-label="Use smaller text"
            aria-pressed={size === "small"}
            onClick={() => changeSize("small")}
          >
            A−
          </button>
          <button
            className="tool-button"
            type="button"
            aria-label="Use normal text size"
            aria-pressed={size === "normal"}
            onClick={() => changeSize("normal")}
          >
            A
          </button>
          <button
            className="tool-button"
            type="button"
            aria-label="Use larger text"
            aria-pressed={size === "large"}
            onClick={() => changeSize("large")}
          >
            A+
          </button>
        </div>
      </div>
    </div>
  );
}
