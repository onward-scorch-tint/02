# Forma — Independent design practice

Forma is a responsive design-studio website.

## Stack

- React + Vite
- Tailwind CSS
- A shadcn-style Button built with Radix Slot and class-variance-authority
- Framer Motion
- Lucide React
- IBM Plex Sans and IBM Plex Mono

## Local development

```bash
npm install
npm run dev
```

Build the static website into `docs/`:

```bash
npm run build
```

## GitHub Pages

The editable React source lives in `src/`. GitHub Pages serves the compiled static output from `docs/`.

In **Settings → Pages**, select **Deploy from a branch**, choose branch **main**, and choose folder **/docs**. GitHub's built-in Pages workflow then publishes the static files; it does not compile React or run Vite.

After changing the React source, run `npm run build` and commit the updated `docs/` output as well as your source changes.
