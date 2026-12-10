# Dayline

Dayline is an editorial news publication built with the Next.js App Router and exported as a static site for GitHub Pages.

## Local development

Use Node.js 22 or later.

```bash
npm install
npm run dev
```

The development site uses the `/02` base path.

## Validation and production build

```bash
npm run check:content
npm run build
```

The content check validates story identifiers, section references, dates, source links and article structure. The production build creates the static export in `out/` and then publishes that output into the repository root.

## Project structure

- `app/` — homepage, section pages, article pages and global styles.
- `components/` — shared navigation, search, story cards and reader controls.
- `lib/site.js` — edition date and section/navigation definitions.
- `lib/stories.js` — editorial content and story queries.
- `lib/saved-stories.js` — browser-local reading-list storage.
- `scripts/` — content validation and static publishing.

## Publishing

GitHub Actions validates the content and builds the static export on pull requests. A push to `main` runs the same build and commits the generated publication output. GitHub Pages serves the generated files from the repository root; no Node.js server is needed at runtime.

Generated root files and `_next/` are build output. Make application changes in `app/`, `components/` or `lib/`, not in the generated HTML.
