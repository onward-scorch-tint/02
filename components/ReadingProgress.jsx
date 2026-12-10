'use client';

import { useEffect, useState } from "react";

export default function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    function updateProgress() {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const article = document.querySelector(".article-copy");

        if (!article) {
          setProgress(0);
          return;
        }

        const scrollableHeight =
          article.scrollHeight - window.innerHeight;
        const distancePassed = Math.max(
          0,
          Math.min(
            scrollableHeight,
            -article.getBoundingClientRect().top,
          ),
        );

        setProgress(
          scrollableHeight > 0
            ? (distancePassed / scrollableHeight) * 100
            : 0,
        );
      });
    }

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <div className="reading-progress" aria-hidden="true">
      <span style={{ width: `${progress}%` }} />
    </div>
  );
}
