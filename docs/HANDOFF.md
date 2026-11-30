# Handoff: where the build stands

Last updated: 2026-11-30. All 14 tasks completed on `main` and ready for GitHub Pages.

Read these first:

- Design (the authority): `docs/superpowers/specs/2026-11-29-fatloss-site-design.md`
- Plan (14 tasks): `docs/superpowers/plans/2026-11-29-fatloss-site.md`
- Safety score rules: `docs/safety-rubric.md`
- Monthly refresh procedure: `docs/updating.md`

## Rules that always apply

- Never mention Claude, Anthropic, AI or any assistant in commits, branches or PRs. No `Co-Authored-By` lines.
- No drug doses. No "X cures Y". No brand endorsement; brand names only as "also known as".
- Every factual claim links to a source. Where evidence is unclear, rate "Careful", never "Best fit".
- Kids: medicine and surgery are never "Best fit". They are "Careful" with a minimum age of 12 (medicine) or 13 (surgery), specialist-led.
- Images: free-license only (Wikimedia Commons, Unsplash, Pexels, public-domain NIH/CDC), with credit, license and source URL recorded. Videos: YouTube embeds via `youtube-nocookie.com` only.
- Reviews are summarized in our own words, with links. Never copy text.
- No API keys, analytics, cookies or tracking. Guide answers never leave the browser.
- Plain words, short headings and bullets.

## Running it locally

This drive does not allow symlinks, so `node_modules/.bin` does not exist (`.npmrc` has `bin-links=false`). Call the tools directly:

```bash
node node_modules/vitest/vitest.mjs run                      # tests
node node_modules/astro/bin/astro.mjs build && node node_modules/pagefind/lib/runner/bin.cjs --site dist   # build + search index
node node_modules/astro/bin/astro.mjs preview --port 4321    # serve dist at http://localhost:4321
node scripts/fetch-news.mjs                                  # refresh src/data/news.json
```

Keep the `package.json` scripts standard; CI uses them.

## Completed

| Task | What |
|---|---|
| 1 | Astro scaffold, layout, footer, Terms, Privacy, CNAME |
| 2 | Data schema (zod), 11 conditions data, seed methods |
| 3 | Guide engine `src/lib/guide.ts` (including BMI & missing-condition safety rules) |
| 4 | Method library, detail pages, filters, Pagefind search |
| 5 | Homepage personal guide, New & Emerging showcase |
| 6 | Women, Men, Kids and condition pages |
| 7 | RSS news fetcher and news page |
| 8 | Medication content: 14 medication methods + shared diagram `public/diagrams/glp1.svg` |
| 9 | Surgery and endoscopic/device content: 12 methods + `bariatric-surgery.svg` and `endoscopic-device.svg` |
| 10 | Diet content: 15 diet methods |
| 11 | Exercise and behavior content: 14 methods (including full `walking.yaml`) |
| 12 | Supplements and fads: 13 methods (69 total methods) + homepage "What's new this month" summary |
| 13 | Monthly update procedure (`docs/updating.md`) and `README.md` |
| 14 | CI workflows (`.github/workflows/site.yml`, `.github/workflows/links.yml`) and GitHub Pages deploy |

## Owner must do before launch

- Read every medical page. No doctor has reviewed the content.
- Add DNS record at `swiftwf.com`: `CNAME  fatloss  →  amir-qayyum-khan.github.io`, then enforce HTTPS on GitHub Pages once DNS propagates.
