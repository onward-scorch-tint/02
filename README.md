# Dayline

A statically exported editorial news publication built with the Next.js App Router.

## Development

```bash
npm install
npm run dev
```

The development site is served under the configured `/02` base path.

## Production build

```bash
npm run build
```

Next.js generates an HTML file for the front page, every desk, and every article in `out/`. The publish script copies the static files to the repository root for GitHub Pages branch-based hosting.

## Publishing

GitHub Actions rebuilds the static publication when source files change. The generated HTML and assets are committed to the root of `main`, where GitHub Pages serves them. No Node.js server is required at runtime.

The current edition includes sourced summaries and analysis. Every article links to its underlying reporting or primary source.
