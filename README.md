# Fat Loss Guide

Static, searchable guide to 69 weight-loss methods for [https://fatloss.swiftwf.com](https://fatloss.swiftwf.com), built with Astro, TypeScript, Pagefind, and Vitest, and deployed to GitHub Pages.

## Key features

- **Personal guide (`src/lib/guide.ts`)**: Runs 100% locally in the visitor's browser with zero data collection, sorting methods into Best fit, Careful, and Avoid based on sex, age, BMI, health conditions, preferences, and budget.
- **Method library (`src/pages/methods/`)**: 69 researched methods across diet, exercise, behavior, medication, surgery, endoscopic/devices, supplements, and fads—each validated at build time with `zod` (`src/lib/schema.ts`).
- **New & Emerging (`src/pages/emerging.astro`)**: Highlights new oral and multi-hormone GLP-1 medications, newer surgeries, and endoscopic procedures.
- **Audience & condition guides**: Dedicated pages for women, men, kids (AAP 2023 family-centered framing), and 11 health conditions.
- **Daily RSS news (`scripts/fetch-news.mjs`)**: Keyless GitHub Action fetches public health and journal RSS feeds into `src/data/news.json`.

## Local commands

```bash
npm install
npm run dev      # local dev server
npm test         # run Vitest suite
npm run build    # astro build + pagefind search index
npm run preview  # preview built dist/
npm run news     # refresh src/data/news.json from RSS feeds
```

If running on a drive that disallows symlinks (`bin-links=false` in `.npmrc`), invoke the binaries directly:

```bash
node node_modules/vitest/vitest.mjs run
node node_modules/astro/bin/astro.mjs build && node node_modules/pagefind/lib/runner/bin.cjs --site dist
node node_modules/astro/bin/astro.mjs preview --port 4321
node scripts/fetch-news.mjs
```

## Automatic updates & CI

- **Deploy & daily news (`.github/workflows/site.yml`)**: Runs tests, builds the site, checks internal links with `lychee`, and deploys to GitHub Pages on every push to `main`. On the daily `06:00 UTC` schedule, it also refreshes `src/data/news.json` and commits changes if any.
- **Weekly external link check (`.github/workflows/links.yml`)**: Runs every Monday at `07:00 UTC` and opens/updates a `Broken links report` GitHub issue if external links fail.
- **Monthly content refresh**: Follow [docs/updating.md](docs/updating.md).

## DNS setup (GitHub Pages custom domain)

`public/CNAME` is set to `fatloss.swiftwf.com`. At your DNS provider for `swiftwf.com`, add:

```text
CNAME  fatloss  ->  amir-qayyum-khan.github.io
```

Then enable **Enforce HTTPS** in the repository's GitHub Pages settings once DNS resolves.
