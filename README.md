# Dayline

A statically exported editorial news publication built with Next.js App Router.

## Development

```bash
npm install
npm run dev
```

The development site is served under the configured `/02` base path.

## Production

```bash
npm run build
```

Next.js exports every route into `out/`. The publish script copies the generated HTML and assets to the repository root for GitHub Pages branch-based hosting.

## Publishing

GitHub Actions rebuilds the static publication when application source files change. The generated HTML is committed to the root of `main`, where GitHub Pages serves it. No Node.js server is required at runtime.

The current editorial edition contains sourced summaries and analysis. Each article links to its underlying reporting or primary source.
