# Forma — Independent design practice

A responsive design-studio website with an editorial visual system.

## Stack

- React + Vite
- Tailwind CSS
- shadcn-style Button (Radix Slot + class-variance-authority)
- Framer Motion
- Lucide React
- IBM Plex Sans and IBM Plex Mono

## Local development

```bash
npm install
npm run dev
```

Create the production site:

```bash
npm run build
```

The build writes the compiled site into `docs/` and also generates the root `index.html` used by GitHub Pages.

## GitHub Pages

Pages uses **Deploy from a branch → main → /(root)**. GitHub's built-in Pages workflow serves the already-built static files; it does not run the React/Vite build.

After changing source files, run `npm run build` and commit the generated root `index.html` and `docs/` assets together with your source changes.
