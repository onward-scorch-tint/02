export const SAVED_STORIES_KEY = "dayline:saved:v1";

const CHANGE_EVENT = "dayline:saved-change";

export function readSavedStorySlugs() {
  try {
    const stored = JSON.parse(
      window.localStorage.getItem(SAVED_STORIES_KEY) ?? "[]",
    );

    if (!Array.isArray(stored)) {
      return [];
    }

    return [...new Set(stored.filter((slug) => typeof slug === "string"))];
  } catch {
    return [];
  }
}

export function toggleSavedStory(slug) {
  const current = readSavedStorySlugs();
  const next = current.includes(slug)
    ? current.filter((item) => item !== slug)
    : [...current, slug];

  try {
    window.localStorage.setItem(SAVED_STORIES_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(CHANGE_EVENT));
    return next;
  } catch {
    return current;
  }
}

export function subscribeToSavedStories(listener) {
  window.addEventListener(CHANGE_EVENT, listener);
  window.addEventListener("storage", listener);

  return () => {
    window.removeEventListener(CHANGE_EVENT, listener);
    window.removeEventListener("storage", listener);
  };
}
