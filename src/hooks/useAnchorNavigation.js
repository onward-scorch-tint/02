import { useEffect } from "react";

function findTarget(hash) {
  if (!hash || hash === "#") return null;

  let id = hash.slice(1);
  try {
    id = decodeURIComponent(id);
  } catch {
    // Leave malformed fragments untouched; there is no valid target to resolve.
  }

  return document.getElementById(id);
}

export default function useAnchorNavigation() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scrollToFragment = (hash, behavior = "auto") => {
      const target = findTarget(hash);
      if (!target) return false;

      target.scrollIntoView({
        behavior: reduceMotion ? "auto" : behavior,
        block: "start",
      });
      return true;
    };

    const onDocumentClick = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const anchor = event.target instanceof Element
        ? event.target.closest("a[href]")
        : null;

      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      const destination = new URL(anchor.href, window.location.href);
      const current = new URL(window.location.href);

      if (
        destination.origin !== current.origin ||
        destination.pathname !== current.pathname ||
        destination.search !== current.search ||
        !destination.hash
      ) {
        return;
      }

      const target = findTarget(destination.hash);
      if (!target) return;

      // Handle same-fragment clicks too; browsers may not emit hashchange
      // when the URL already contains the selected fragment.
      event.preventDefault();
      if (destination.hash !== window.location.hash) {
        window.history.pushState(null, "", destination.hash);
      }

      // The mobile menu exits over 220ms. Wait for that layout change to
      // finish before scrolling so the final target position stays stable.
      const delay = anchor.closest(".mobile-nav") ? 250 : 0;
      window.setTimeout(() => {
        target.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "start",
        });
      }, delay);
    };

    const onLocationChange = () => {
      window.requestAnimationFrame(() => scrollToFragment(window.location.hash));
    };

    document.addEventListener("click", onDocumentClick);
    window.addEventListener("popstate", onLocationChange);
    window.addEventListener("hashchange", onLocationChange);

    // React mounts section IDs after the browser's initial fragment lookup.
    // Resolve direct links after the first render has committed.
    if (window.location.hash) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => scrollToFragment(window.location.hash));
      });
    }

    return () => {
      document.removeEventListener("click", onDocumentClick);
      window.removeEventListener("popstate", onLocationChange);
      window.removeEventListener("hashchange", onLocationChange);
    };
  }, []);
}
