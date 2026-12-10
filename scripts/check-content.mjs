import {
  getRelatedStories,
  getStoriesForSection,
  getStory,
  STORIES,
} from "../lib/stories.js";
import { SECTIONS } from "../lib/site.js";

const errors = [];
const validSections = new Set(Object.keys(SECTIONS));
const requiredFields = [
  "slug",
  "title",
  "deck",
  "category",
  "categories",
  "date",
  "isoDate",
  "readingTime",
  "byline",
  "image",
  "imageAlt",
  "imageCredit",
  "sourceName",
  "sourceDate",
  "sourceUrl",
  "sourceNote",
  "body",
];

function report(message) {
  errors.push(message);
}

function isHttpsUrl(value) {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

if (!Array.isArray(STORIES) || STORIES.length === 0) {
  report("The publication must contain at least one story.");
}

const seenSlugs = new Set();

for (const [storyIndex, story] of STORIES.entries()) {
  const label = story?.slug || `story at index ${storyIndex}`;

  for (const field of requiredFields) {
    if (story?.[field] === undefined || story[field] === null) {
      report(`${label}: missing required field "${field}".`);
    }
  }

  if (typeof story.slug !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(story.slug)) {
    report(`${label}: slug must be lowercase kebab-case.`);
  } else if (seenSlugs.has(story.slug)) {
    report(`${label}: duplicate slug "${story.slug}".`);
  } else {
    seenSlugs.add(story.slug);
  }

  for (const field of ["title", "deck", "category", "date", "readingTime", "byline", "imageAlt", "imageCredit", "sourceName", "sourceDate", "sourceNote"]) {
    if (typeof story[field] !== "string" || story[field].trim().length === 0) {
      report(`${label}: "${field}" must be a non-empty string.`);
    }
  }

  if (
    typeof story.isoDate !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(story.isoDate) ||
    Number.isNaN(Date.parse(story.isoDate)) ||
    new Date(story.isoDate).toISOString().slice(0, 10) !== story.isoDate
  ) {
    report(`${label}: isoDate must be a real date in YYYY-MM-DD format.`);
  }

  if (!Array.isArray(story.categories) || story.categories.length === 0) {
    report(`${label}: categories must contain at least one section.`);
  } else {
    for (const section of story.categories) {
      if (!validSections.has(section)) {
        report(`${label}: unknown section "${section}".`);
      }
    }
  }

  if (!isHttpsUrl(story.image)) {
    report(`${label}: image must be a valid HTTPS URL.`);
  }

  if (!isHttpsUrl(story.sourceUrl)) {
    report(`${label}: sourceUrl must be a valid HTTPS URL.`);
  }

  if (!Array.isArray(story.body) || story.body.length === 0) {
    report(`${label}: body must contain at least one section.`);
  } else {
    for (const [sectionIndex, section] of story.body.entries()) {
      const sectionLabel = `${label}, body section ${sectionIndex + 1}`;

      if (typeof section.heading !== "string" || !section.heading.trim()) {
        report(`${sectionLabel}: heading is required.`);
      }

      if (
        !Array.isArray(section.paragraphs) ||
        section.paragraphs.length === 0 ||
        section.paragraphs.some(
          (paragraph) =>
            typeof paragraph !== "string" || !paragraph.trim(),
        )
      ) {
        report(`${sectionLabel}: paragraphs must be non-empty strings.`);
      }

      if (
        section.bullets !== undefined &&
        (!Array.isArray(section.bullets) ||
          section.bullets.some(
            (bullet) => typeof bullet !== "string" || !bullet.trim(),
          ))
      ) {
        report(`${sectionLabel}: bullets must be non-empty strings.`);
      }
    }
  }

  if (getStory(story.slug) !== story) {
    report(`${label}: getStory() does not return this story.`);
  }

  const related = getRelatedStories(story, 3);
  if (related.some((item) => item.slug === story.slug)) {
    report(`${label}: related stories include the current story.`);
  }
}

for (const section of validSections) {
  if (getStoriesForSection(section).length === 0) {
    report(`Section "${section}" has no stories and would render as not found.`);
  }
}

if (errors.length > 0) {
  console.error(`Content validation failed with ${errors.length} issue(s):`);
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exitCode = 1;
} else {
  console.log(
    `Content validation passed: ${STORIES.length} stories across ${validSections.size} sections.`,
  );
}
