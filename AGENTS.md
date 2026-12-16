# Repository Guidelines

## Project Structure & Module Organization

This repository contains the static Spanish-language “Optimiza Windows” site. Application code lives in `src/`:

- `src/pages/` defines routes, including dynamic `[slug].astro` pages.
- `src/components/` contains Astro components and interactive React islands; reusable shadcn-style primitives are in `src/components/ui/`.
- `src/content/guias/` contains Markdown guides managed through Astro content collections.
- `src/data/` stores tools, profiles, ISO, FAQ, and glossary data.
- `src/layouts/` and `src/styles/` provide shared layout and Tailwind v4 styling.
- `public/` contains static images and other public assets; `docs/` contains maintenance notes.

Keep route-specific content near its page, shared UI in `components`, and editorial data in `src/data` or content collections. Do not commit generated `dist/` output unless a deployment workflow explicitly requires it.

## Build, Test, and Development Commands

Use Node.js 22+ and npm:

```bash
npm install       # install dependencies
npm run dev       # start Astro at http://localhost:4321
npm run build     # validate and generate the static site in dist/
npm run preview   # serve the generated dist/ directory locally
```

There are currently no dedicated test or lint scripts. Run `npm run build` before submitting changes, and manually check affected routes at desktop and mobile widths.

## Coding Style & Naming Conventions

Use two-space indentation, semicolons in TypeScript/JavaScript, and single quotes, matching the existing source. Use PascalCase for React/Astro component filenames, camelCase for TypeScript helpers and data keys, and kebab-case for route/content filenames (for example, `primer-uso-winutil.md`). Keep user-facing text in Spanish and preserve the existing accessible, semantic HTML patterns.

## Testing Guidelines

No automated test framework or coverage threshold is configured. For UI or content changes, verify the relevant page, navigation, links, responsive layout, interactive React islands, and browser console. For content changes, also check Markdown frontmatter and internal links.

## Commit & Pull Request Guidelines

Git history is not included in this working copy, so use concise imperative commit subjects such as `Add SHA-256 guide` or `Fix mobile tools filter`. Keep commits focused. Pull requests should explain the user-visible change, list verification commands, link any relevant issue, and include screenshots or screen recordings for visual changes. Mention content sources or link updates when applicable.

## Security & Content Notes

Do not add secrets, analytics, backend services, or downloaded ISOs. Keep third-party download links pointed to official or documented sources, and update `docs/actualizar-enlaces.md` when versions or external URLs change.
