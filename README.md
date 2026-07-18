# Markdown Tools Project

A Vite-powered edition of [StackEdit](https://github.com/benweet/stackedit), the full-featured in-browser Markdown editor.

## Features

- Rich Markdown editing with live preview and synchronized scrolling
- CommonMark, GitHub Flavored Markdown, Markdown Extra and extensions
- KaTeX math, Mermaid diagrams, musical scores and emoji
- Local browser storage and offline-friendly editing
- Markdown, HTML and template-based export
- Vue 2.7 application served and built with Vite 5

## Local development

Requires Node.js 18 or newer.

```bash
npm install
npm start
```

Open <http://localhost:8080>.

## Production build

```bash
npm run build
npm run preview
```

The static production output is generated in `dist/`.

## Deploy to Vercel

Import this repository in Vercel. The included `vercel.json` runs `npm run build` and publishes `dist/`.

## Migration status

The editor, local persistence and static export are available in the Vite build. The legacy Webpack PWA updater is intentionally disabled. Server-backed integrations such as GitHub OAuth token exchange, Pandoc and wkhtmltopdf export still require the original Express services and are not part of the static Vercel deployment.

The source still contains legacy Sass syntax. Dart Sass currently builds it successfully while reporting deprecation warnings.

## Attribution and license

Based on StackEdit 5.15.4 by Benoit Schweblin and contributors. Licensed under the Apache License 2.0; see [LICENSE](LICENSE).
