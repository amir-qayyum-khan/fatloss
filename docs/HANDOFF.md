# Handoff: where the build stands

Last updated: 2026-11-30. Branch: `build-site`. Nothing is pushed yet.

Read these first:

- Design (the authority): `docs/superpowers/specs/2026-11-29-fatloss-site-design.md`
- Plan (14 tasks): `docs/superpowers/plans/2026-11-29-fatloss-site.md`
- Safety score rules: `docs/safety-rubric.md`
- Detailed log, if present (git-ignored): `.superpowers/sdd/2026-11-29-fatloss-site/progress.md`

## Rules that always apply

- Never mention Claude, Anthropic, AI or any assistant in commits, branches or PRs. No `Co-Authored-By` lines.
- No drug doses. No "X cures Y". No brand endorsement; brand names only as "also known as".
- Every factual claim links to a source. Where evidence is unclear, rate "Careful", never "Best fit".
- Kids: medicine and surgery are never "Best fit". They are "Careful" with a minimum age of 12 (medicine) or 13 (surgery), specialist-led.
- Images: free-license only (Wikimedia Commons, Unsplash, Pexels, public-domain NIH/CDC), with credit, license and source URL recorded. Videos: YouTube embeds via `youtube-nocookie.com` only.
- Reviews are summarized in our own words, with links. Never copy text.
- No API keys, analytics, cookies or tracking. Guide answers never leave the browser.
- Plain words, short headings and bullets.
- Do not push, create the GitHub repo or enable Pages without the owner's go-ahead.

## Running it locally

This drive does not allow symlinks, so `node_modules/.bin` does not exist (`.npmrc` has `bin-links=false`). Call the tools directly:

```bash
node node_modules/vitest/vitest.mjs run                      # tests
node node_modules/astro/bin/astro.mjs build && node node_modules/pagefind/lib/runner/bin.cjs --site dist   # build + search index
node node_modules/astro/bin/astro.mjs preview --port 4321    # serve dist at http://localhost:4321
node scripts/fetch-news.mjs                                  # refresh src/data/news.json
```

Keep the `package.json` scripts standard; CI uses them.

## Done

| Task | What | Commits |
|---|---|---|
| 1 | Astro scaffold, layout, footer, Terms, Privacy, CNAME | daaf53a |
| 2 | Data schema (zod), conditions data, 2 seed methods | 0e3bc85..d6ccda8 |
| 3 | Guide engine `src/lib/guide.ts` | 4564cd2 |
| 4 | Method library, detail pages, filters, Pagefind search | de0eb7b |
| 5 | Homepage personal guide, New & Emerging page | bf73405..92de208 |
| 6 | Women, Men, Kids and condition pages | 47d6024..8a9d9ba |
| 7 | RSS news fetcher and news page | f53b2d9 |
| — | Fix: fit notes overlapped the next heading | b7400e0 |
| 8 | Medication content: 15 methods (7 marked new), shared diagram `public/diagrams/glp1.svg` | fdabf02 |


Task 8 was not reviewed. Known gaps to check:

- Orforglipron: EMA set to not-approved. CHMP gave a positive opinion on 2026-10-15, but the European Commission decision was still pending. Recheck.
- CagriSema: FDA set to in-trials. It is under FDA review, with a decision expected Q4 2026. Recheck.
- Prices come from third-party price trackers and are rough. CagriSema and several rounded trial figures are only partly verified.
- Drugs.com review links could not be opened (403 to bots).
- No photos or YouTube videos yet. All 9 GLP-1 files use the one diagram.

## Next: fix batch (do this before Task 9)

Found in review and in a browser check. All are confirmed.

1. **Guide: one condition with no data sends everything to "Other".** Example: a woman aged 45 with type 2 diabetes and a hernia gets every method under Other, because no method has a hernia rule yet. Fix in `src/lib/guide.ts`: a selected condition with no rule caps the method at "Careful", with the reason "No data for <condition>, ask your doctor". "Other" only when nothing at all applies. Add a test.
2. **Guide: semaglutide shows as "Best fit" when no age or BMI is given.** Fix: medication, surgery and endoscopic/device methods stay at "Careful" unless BMI is known and meets the method's threshold. Reason: "Needs a doctor to check your BMI". Add a test.
3. **Nav "Search" links to `/search/`, which does not exist.** Point it to `/methods/#search` (in `src/layouts/Base.astro`) and give the search box that id.
4. **News titles show raw `&#039;`.** In `scripts/fetch-news.mjs` `clean()`, decode entities after stripping tags, for example `.replace(/&#(\d+);/g,(_,n)=>String.fromCharCode(n)).replace(/&amp;/g,'&')`. Fix the 4 existing rows in `src/data/news.json`.
5. **News feed noise** (the owner keeps all feeds; only tighten filters). In `scripts/feeds.json`, set `filter: true` on "ScienceDaily diet and weight loss" and "News-Medical". Add keywords `sugar`, `metabol`, `adipos`, `ozempic`, `wegovy`, `calorie`. Make `mergeNews` re-filter existing items. Use `pathToFileURL(process.argv[1]).href` for the main() guard.
6. **Search box text is hard to read in dark mode** (Pagefind input). Set the input text and placeholder colors from `tokens.css`.

Run tests and build after the batch. Commit as `fix: ...`.

## Then

- Tasks 9–12: content batches (surgery and devices, diet, exercise and behavior, supplements and fads). The spec requires 60+ methods in total. Steps are in the plan.
- After Task 12: the homepage "What's new this month" copy, and real content for `walking.yaml`.
- Task 13: `docs/updating.md` (the monthly refresh procedure).
- Task 14: CI (build, tests, internal link check), weekly external link check, daily news cron, deploy to GitHub Pages. Repo `amir-qayyum-khan/fatloss`, public. **The owner must approve before anything is pushed.**
- Final whole-branch review, then the deferred minor issues below.

## Deferred minor issues (fix in the final pass)

- Women page: the PCOS "5–10% weight loss" claim cites PMC12653357, which is unverified. Swap it to the 2023 International PCOS guideline (Teede et al., doi 10.1210/clinem/dgad463) if it can't be confirmed.
- Women and Men pages name brands; prefer generic drug names.
- Kids "Avoid" items show no age. "None yet." wording could read "No methods in this group."
- Spec mentions an "Other options" group in fit pages; the schema has no `other` fit.
- Guide: `#bmi` is not `aria-live`; result headings skip a level; no `<noscript>` link to `/methods/`; a woman under 18 still sees the Pregnancy option; `evaluate()` skips the minimum-age check if called with no age (the form blocks this).
- Library: cost band "$$" has only a `title`, no accessible text; diagram alt text is generic; `.new` style duplicated; layout max width 44rem gives only 2 columns; `pagefind-ui.js` is deprecated in Pagefind 1.6.
- Tests: the slug test uses a cwd-relative path; the guide test fixture skips type-checking; no test for tie-break or reason order.
- News: no topic filter (spec asks for source and topic); FDA feed returns 0 items after filtering; no PubMed or NIH feed (NIH, CDC, NIDDK and Medical News Today feeds returned 403/404).
- Not yet checked: phone-width layout, light mode, keyboard-only use of the guide form.

## Owner must do before launch

- Read every medical page. No doctor has reviewed the content.
- Add DNS record: CNAME `fatloss` → `amir-qayyum-khan.github.io`.
