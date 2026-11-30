# FatLoss Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and deploy fatloss.swiftwf.com: a static, searchable library of 60+ weight-loss methods with a personal Best fit / Careful / Avoid guide, a New & Emerging showcase, condition and audience pages, and an auto-updated news list.

**Architecture:** Astro static site. Each method is one YAML file validated by a zod schema at build time. A pure TypeScript guide engine runs in the browser against a generated `guide-data.json`. A daily GitHub Actions job fetches keyless RSS feeds into `src/data/news.json`, then builds and deploys to GitHub Pages.

**Tech Stack:** Node 22, Astro 5, TypeScript, zod (`astro/zod`), Pagefind, Vitest, fast-xml-parser, GitHub Actions + GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-11-29-fatloss-site-design.md`

## Global Constraints

- No API keys, tokens, AI calls, backend, database, analytics, cookies or ads anywhere (site or CI).
- Site URL `https://fatloss.swiftwf.com`. `public/CNAME` contains exactly `fatloss.swiftwf.com`. Base path `/`.
- Repo: public `amir-qayyum-khan/fatloss`. Git commits never mention Claude, Anthropic or AI.
- Prices: approximate international USD ranges, for example `$200–1,350 / month`.
- Footer on every page: `For education only. Check with your doctor before starting any method.` plus links to `/terms/` and `/privacy/`. No other disclaimer banners or pop-ups.
- Images: free-license only (Wikimedia Commons, Unsplash, Pexels, public-domain NIH/CDC), with credit, license and source URL stored. Videos: `youtube-nocookie.com` embeds only.
- Reviews are summarized in our own words with source links. No "cures" claims. No drug doses.
- Every condition rule and every safety score cites a source. Where evidence is unclear, use `careful`, never `best`.
- Kids: medication and surgery are never `best`. They are `careful` with `minAge` 12 (medication) or 13 (surgery), otherwise `avoid`.
- All prose is plain language, with headings and short bullets, and is run through the `humanize-writing` skill before commit.
- Mobile-first, WCAG AA contrast, keyboard-usable guide.

## Review Focus

1. **Child under the minimum age picks Medicine.** Medication and surgery must land in Avoid, never Best fit. The test is in Task 3.
2. **No conditions and no preferences selected.** The guide still returns audience-based groups, and empty groups show "None" rather than breaking. The test is in Task 3, with a UI check in Task 5.
3. **Blank, zero or absurd height and weight** (0, 900 kg). The BMI shows nothing instead of `NaN` or `Infinity`. The test is in Task 3.
4. **An RSS feed is down or returns malformed XML.** The other feeds are still saved, existing news is kept, duplicates are removed by URL, and the list is capped at 200. The tests are in Task 7.
5. **A method has no image or video.** Its detail page renders without empty media boxes. A fixture is in Task 2 and a build check in Task 4.

---

## File Structure

```
astro.config.mjs            site URL, sitemap integration
package.json                scripts: dev, build (astro build && pagefind --site dist), test, news
public/CNAME                fatloss.swiftwf.com
public/images/methods/      licensed photos (credit in YAML)
public/diagrams/            our own SVG diagrams
src/lib/schema.ts           zod schemas + TS types (Method, Condition, NewsItem, Fit…)
src/lib/guide.ts            pure guide engine: evaluate(), bmi(), priceBand(), worst()
src/lib/format.ts           formatPrice(), statusLabel()
src/content.config.ts       collections methods / conditions / news using schema.ts
src/data/methods/*.yaml     one file per method (slug = filename)
src/data/conditions/*.yaml  one file per condition
src/data/news.json          written by scripts/fetch-news.mjs
src/layouts/Base.astro      head/meta/OG, nav, footer
src/components/             Footer, MethodCard, StatStrip, StatusBadge, FitTable,
                            VideoEmbed, Media, GuideForm (client script), NewsList
src/pages/                  index, methods/index, methods/[slug], emerging, news,
                            women, men, kids, conditions/index, conditions/[slug],
                            terms, privacy, guide-data.json.ts
scripts/fetch-news.mjs      RSS fetcher (exports mergeNews, parseFeed)
scripts/feeds.json          feed list + keyword filter
docs/safety-rubric.md       1–5 safety scoring rule
docs/updating.md            monthly manual refresh procedure (linked from README)
tests/                      schema.test.ts, guide.test.ts, news.test.ts
.github/workflows/site.yml  test + build + deploy; daily news schedule
```

---

### Task 1: Scaffold, base layout, legal pages

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `public/CNAME`, `src/layouts/Base.astro`, `src/components/Footer.astro`, `src/styles/tokens.css`, `src/pages/index.astro` (placeholder), `src/pages/terms.astro`, `src/pages/privacy.astro`, `README.md`, `.gitignore`

**Interfaces:**
- Produces: `Base.astro` props `{ title: string; description: string; image?: string }`. CSS custom properties in `tokens.css` (colors, including `--fit-best`, `--fit-careful`, `--fit-avoid`, light and dark).

- [ ] **Step 1:** Run `npm create astro@latest . -- --template minimal --typescript strict --no-install --no-git`, then `npm i` and `npm i -D vitest pagefind @astrojs/sitemap`.
- [ ] **Step 2:** In `astro.config.mjs`, set `site: 'https://fatloss.swiftwf.com'` and add the sitemap integration. In `package.json`, set `"build": "astro build && pagefind --site dist"`, `"test": "vitest run"` and `"news": "node scripts/fetch-news.mjs"`.
- [ ] **Step 3:** Write `public/CNAME` containing `fatloss.swiftwf.com`.
- [ ] **Step 4:** Build `Base.astro`: a nav (Guide, Methods, New & Emerging, Women, Men, Kids, Conditions, News, Search) and `Footer.astro` with the exact footer copy from Global Constraints.
- [ ] **Step 5:** Write `terms.astro` and `privacy.astro` with the content listed in spec §7.7. Privacy must state: no cookies, no tracking, nothing collected, guide answers stay on the device, and YouTube embeds use youtube-nocookie and follow YouTube's policy. Run the prose through humanize-writing.
- [ ] **Step 6:** Verify. Run `npm run build && grep -l "For education only" dist/terms/index.html dist/privacy/index.html && cat dist/CNAME`. Expected: both paths printed, then `fatloss.swiftwf.com`.
- [ ] **Step 7:** Commit: `git add -A && git commit -m "feat: scaffold site with layout and legal pages"`.

### Task 2: Content schema, rubric, conditions, fixtures

**Files:**
- Create: `src/lib/schema.ts`, `src/content.config.ts`, `docs/safety-rubric.md`, `src/data/conditions/*.yaml`, `src/data/methods/semaglutide.yaml` and `src/data/methods/walking.yaml` (seed entries, completed in later tasks), `tests/schema.test.ts`

**Interfaces:**
- Produces, from `src/lib/schema.ts`:
  - `type Fit = 'best' | 'careful' | 'avoid'`
  - `type Category = 'diet' | 'exercise' | 'behavior' | 'medication' | 'surgery' | 'endoscopic-device' | 'supplement' | 'fad'`
  - `type Approval = 'approved' | 'trials' | 'experimental' | 'not-approved' | 'not-applicable'`
  - `methodSchema`, `conditionSchema`, `newsItemSchema` (zod)
  - `type Method = z.infer<typeof methodSchema>`, plus `Condition` and `NewsItem`
- Method fields (all required unless marked `?`):
  `name, aka: string[], category: Category, summary (≤200 chars), howItWorks: string[] (1–3), isNew: boolean,
  status: { fda: Approval, ema: Approval, checked: 'YYYY-MM' },
  effect: { avgLossPct: number|null, range: string, timeframe: string },
  safety: { score: 1–5 int, reason: string, source: url },
  price: { minUsd: number ≥0, maxUsd: number ≥ minUsd, unit: 'free'|'one-time'|'month'|'year', drivers: string },
  audience: { women: FitNote, men: FitNote, kids: FitNote & { minAge?: int } },   // FitNote = { fit: Fit, note: string }
  conditions: Record<conditionSlug, { fit: Fit, reason: string, source: url }>,
  reviews: { likes: string[], complaints: string[], sentiment: 'positive'|'mixed'|'negative', sources: {title, url}[] (≥1) },
  cautions: string[] (≥1), sideEffects: { common: string[], serious: string[] },
  research: { title, year: int, finding, url }[] (≥1),
  media: { image?: { src, alt, credit, license, sourceUrl }, diagram?: string, videos: { youtubeId, title }[] },
  compare: string[], lastChecked: 'YYYY-MM'`
- Refinement: if `category` is `medication` or `surgery`, then `audience.kids.fit !== 'best'`, and `minAge` is required when kids fit is `careful`.
- Condition fields: `name, summary, whatHelps: string[], watchOut: string[], sources: {title,url}[]`. Slugs at minimum: `type-2-diabetes, type-1-diabetes, hernia, kidney-stones, gallstones, pcos, thyroid, heart-disease, high-blood-pressure, pregnancy, joint-problems`.
- `NewsItem`: `{ title, url, source, date (ISO string) }`.

- [ ] **Step 1: Write failing tests** in `tests/schema.test.ts`:
  - `accepts semaglutide.yaml`: parse the file with `yaml` and run `methodSchema.parse`, which must not throw.
  - `rejects kids best for medication`: clone the fixture, set `audience.kids.fit='best'`, and expect `safeParse(...).success === false`.
  - `rejects condition rule without source`: delete `conditions['type-2-diabetes'].source` and expect failure.
  - `rejects maxUsd < minUsd`, which must fail.
  - `accepts method with no image and no videos` (walking.yaml has neither), which must pass.
- [ ] **Step 2:** Run `npm i -D yaml && npx vitest run tests/schema.test.ts`. Expected: FAIL, because the module is not found.
- [ ] **Step 3:** Implement `schema.ts` with the fields above, then `content.config.ts` using `glob({ pattern: '*.yaml', base: './src/data/methods' })`, the same for conditions, and `file('src/data/news.json')` for news (start it as `[]`).
- [ ] **Step 4:** Write `docs/safety-rubric.md`. Score 5 means minimal risk with no supervision needed. Score 4 means mild, common side effects. Score 3 means notable side effects or medical supervision advised. Score 2 means serious risks are possible and supervision is required. Score 1 means serious risk, or unproven and potentially harmful. The rule is to score the worst plausible outcome, weighted by how often it happens, and every score needs a source.
- [ ] **Step 5:** Write the condition YAMLs. Research each one with WebSearch and source it from ADA, NICE, AAP, Endocrine Society, ASMBS, NIH/NIDDK or the Mayo Clinic. Run the prose through humanize-writing.
- [ ] **Step 6:** Run `npx vitest run tests/schema.test.ts && npm run build`. Expected: all pass, and the build succeeds.
- [ ] **Step 7:** Commit `feat: add content schema, safety rubric and condition data`.

### Task 3: Guide engine

**Files:**
- Create: `src/lib/guide.ts`, `tests/guide.test.ts`

**Interfaces:**
- Consumes: `Method`, `Fit` and `Category` from `schema.ts`.
- Produces:
  - `type Profile = { sex: 'woman'|'man'|'child'; age: number|null; heightCm: number|null; weightKg: number|null; conditions: string[]; prefs: Category[]; budget: '$'|'$$'|'$$$'|null }`
  - `type GuideMethod = Pick<Method,'name'|'category'|'summary'|'audience'|'conditions'|'price'|'safety'|'isNew'> & { slug: string }`
  - `type Placed = { slug: string; name: string; reason: string }`
  - `evaluate(p: Profile, ms: GuideMethod[]): { best: Placed[]; careful: Placed[]; avoid: Placed[]; other: Placed[] }`
  - `bmi(heightCm: number|null, weightKg: number|null): number|null`
  - `priceBand(price: Method['price']): '$'|'$$'|'$$$'`
  - `worst(a: Fit, b: Fit): Fit`
- Rules (the algorithm):
  1. If `prefs` is non-empty, drop methods whose category is not in `prefs`.
  2. Set `fit` from the audience entry for the visitor's sex (`child` maps to `kids`). For a child with `age < kids.minAge`, use `avoid` with the reason "Not for under-{minAge}s".
  3. For each selected condition with an entry, `fit = worst(fit, entry.fit)`, and the reason becomes that entry's reason. The most cautious result wins: avoid > careful > best.
  4. If the fit is still `best`, but a selected condition has no entry, or `budget` is set and `priceBand > budget`, the method goes to `other` (reason "No specific evidence for {condition}" or "Over your budget").
  5. Sort each group by `safety.score` descending, then name.
  - `priceBand`: `free` is `$`. For `month`, ≤50 is `$`, ≤500 is `$$`, otherwise `$$$`. For `year`, divide by 12 and apply the month rule. For `one-time`, ≤500 is `$`, ≤5000 is `$$`, otherwise `$$$`. Always use `maxUsd`.
  - `bmi`: returns null unless 50 ≤ heightCm ≤ 250 and 10 ≤ weightKg ≤ 400. Otherwise it returns `round1(kg / m²)`.

- [ ] **Step 1: Write failing tests** with an inline fixture of 4 methods (`semaglutide` medication with kids careful/minAge 12, `crunches` exercise with hernia avoid, `walking` exercise best everywhere, `vlcd` diet with t2 diabetes careful):
  - `child aged 10 picking medicine gets semaglutide in avoid`
  - `child aged 14 gets semaglutide in careful, never best`
  - `hernia puts crunches in avoid with hernia reason`
  - `worst wins: method best for diabetes but avoid for hernia lands in avoid`
  - `no conditions and no prefs returns walking in best and does not throw`
  - `selected condition without entry moves a best method to other`
  - `budget $ moves a $$$ best method to other`
  - `prefs ['exercise'] excludes semaglutide from every group`
  - `bmi(0, 70) === null; bmi(170, 900) === null; bmi(170, 70) === 24.2`
  - `priceBand({unit:'month',minUsd:200,maxUsd:1350}) === '$$$'; priceBand({unit:'free',minUsd:0,maxUsd:0}) === '$'`
- [ ] **Step 2:** Run `npx vitest run tests/guide.test.ts`. Expected: FAIL.
- [ ] **Step 3:** Implement `guide.ts` per the rules above. Keep it pure, with no DOM access.
- [ ] **Step 4:** Run `npx vitest run tests/guide.test.ts`. Expected: PASS.
- [ ] **Step 5:** Commit `feat: add guide engine`.

### Task 4: Method pages, library, search

**Files:**
- Create: `src/lib/format.ts`, `src/components/{MethodCard,StatStrip,StatusBadge,FitTable,VideoEmbed,Media}.astro`, `src/pages/methods/index.astro`, `src/pages/methods/[slug].astro`

**Interfaces:**
- Consumes: `getCollection('methods')` and `Method`.
- Produces:
  - `formatPrice(price): string`, which gives `"$200–1,350 / month"`, `"Free"` or `"$9,000–25,000 one-time"`
  - `statusLabel(status): { label: 'Approved'|'In trials'|'Experimental'|'Not approved'|'N/A'; detail: string }`, using the most advanced of FDA and EMA (approved > trials > experimental > not-approved). The detail is `"FDA: … · EMA: … (checked YYYY-MM)"`.
  - `MethodCard` props `{ method: Method; slug: string }`, reused by Tasks 5 and 6.

- [ ] **Step 1:** Add tests to `tests/guide.test.ts` (or a new `tests/format.test.ts`): `formatPrice` cases from the Produces block, and `statusLabel({fda:'trials',ema:'approved',checked:'2026-11'}).label === 'Approved'`.
- [ ] **Step 2:** Run the tests. Expected: FAIL. Then implement `format.ts` and run again. Expected: PASS.
- [ ] **Step 3:** Build the detail page in the section order of spec §7.3: header, StatStrip (avg loss %, safety dots, price, time), Media, How it works, Best for, Price range, Reviews, Cautions, Side effects (serious ones in `--fit-avoid` red), Conditions (FitTable), Research, Compare with, Last checked. Cautions and Side effects are always expanded. `Media` renders nothing when there is no image, diagram or video. `VideoEmbed` uses `https://www.youtube-nocookie.com/embed/{id}` with `loading="lazy"` and a title.
- [ ] **Step 4:** Build the library page: a card grid with client-side filter chips for category, audience (women/men/kids fit ≠ avoid), condition (fit ≠ avoid), cost band, minimum safety and status. Filter by `data-*` attributes, with no framework. Add a Pagefind search box using `/pagefind/pagefind-ui.js`. Add `data-pagefind-body` on detail pages only.
- [ ] **Step 5:** Verify. Run `npm run build && ls dist/methods/semaglutide/index.html dist/methods/walking/index.html dist/pagefind/pagefind.js && ! grep -q 'class="media"' dist/methods/walking/index.html`. Expected: three paths listed and an exit code of 0.
- [ ] **Step 6:** Commit `feat: add method library, detail pages and search`.

### Task 5: Homepage guide and New & Emerging

**Files:**
- Create: `src/pages/guide-data.json.ts`, `src/components/GuideForm.astro`, `src/pages/emerging.astro`
- Modify: `src/pages/index.astro`

**Interfaces:**
- Consumes: `evaluate`, `bmi`, `Profile` and `GuideMethod` from Task 3, and `MethodCard` from Task 4.
- Produces: `/guide-data.json`, which is `GuideMethod[]` (only the fields in the type).

- [ ] **Step 1:** Write the `guide-data.json.ts` static endpoint. It maps the collection to `GuideMethod[]`.
- [ ] **Step 2:** Write `GuideForm.astro`, a 4-step form per spec §7.1. The `<script>` imports `evaluate` from `../lib/guide`, fetches `/guide-data.json`, and renders the Best fit / Careful / Avoid / Other groups. Each item has a reason line and links to `/methods/{slug}/`. Empty groups show "None". Show "Pregnancy / breastfeeding" only when "Woman" is selected. The BMI line is hidden when `bmi()` returns null. If the fetch fails, show "The guide couldn't load. Browse all methods →". Never persist or send answers anywhere.
- [ ] **Step 3:** Write `index.astro`: a hero with GuideForm, a "Browse all methods" link and search, a New & Emerging strip (methods with `isNew`, sorted by `status.checked` descending, showing 6), the latest 5 news items, and links to the audience pages.
- [ ] **Step 4:** Write `emerging.astro`: all `isNew` methods grouped by category (Drugs, Surgery, Endoscopic/devices, Other), each with its status badge and detail.
- [ ] **Step 5:** Verify. Run `npm run build && node -e "const d=require('./dist/guide-data.json');if(!d.length||!d[0].slug)process.exit(1)"`. Expected: exit code 0. Then do a manual check with `npm run preview`. Submit with nothing selected: the groups render. Select child, age 10 and Medicine: semaglutide appears under Avoid. Check keyboard tab order through the form.
- [ ] **Step 6:** Commit `feat: add personal guide and emerging showcase`.

### Task 6: Audience and condition pages

**Files:**
- Create: `src/pages/women.astro`, `src/pages/men.astro`, `src/pages/kids.astro`, `src/pages/conditions/index.astro`, `src/pages/conditions/[slug].astro`

**Interfaces:**
- Consumes: the `conditions` and `methods` collections, and `MethodCard`.

- [ ] **Step 1:** Write `conditions/[slug].astro`: summary, what helps, what to watch out for, then the methods grouped by their fit for this condition (best / careful / avoid) with reasons, then sources.
- [ ] **Step 2:** Write the audience pages. Each has a short plain-language intro and methods grouped by `audience.<x>.fit`. Women covers PCOS, pregnancy, menopause and GLP-1s with fertility. Kids is family- and doctor-led, explains AAP 2023 simply, and shows medicine and surgery only as "Careful: specialist-led, age 12+/13+". Research the intro text with WebSearch, cite it, and run it through humanize-writing.
- [ ] **Step 3:** Run `npm run build && ls dist/conditions/hernia/index.html dist/kids/index.html`. Expected: both listed.
- [ ] **Step 4:** Commit `feat: add audience and condition pages`.

### Task 7: News fetcher and news page

**Files:**
- Create: `scripts/fetch-news.mjs`, `scripts/feeds.json`, `tests/news.test.ts`, `src/components/NewsList.astro`, `src/pages/news.astro`

**Interfaces:**
- Produces, from `scripts/fetch-news.mjs`:
  - `parseFeed(xml: string, source: string): NewsItem[]` handles RSS 2.0 and Atom, and returns `[]` on bad XML.
  - `filterItems(items, keywords: string[]): NewsItem[]` matches title, case-insensitive.
  - `mergeNews(existing: NewsItem[], fresh: NewsItem[], cap = 200): NewsItem[]` de-duplicates by `url`, sorts by date descending and caps the list.
  - `main()` reads `feeds.json`, fetches each feed with a 15 s timeout and catches per-feed errors (logging and continuing), then writes `src/data/news.json` only if the merged list differs.
- `feeds.json`: `{ "keywords": ["obes","weight","GLP-1","semaglutide","tirzepatide","bariatric","diet","fat loss"], "feeds": [{ "source": "...", "url": "...", "filter": true|false }] }`. The builder picks free, keyless, reputable feeds: FDA press releases, NIH news releases, ScienceDaily obesity, a PubMed saved-search RSS, and others. Specialist feeds use `filter:false`.

- [ ] **Step 1: Write failing tests** with inline XML fixtures:
  - `parseFeed reads RSS 2.0 items (title, link, pubDate→ISO)`
  - `parseFeed reads Atom entries`
  - `parseFeed returns [] for malformed XML`
  - `mergeNews dedupes by url keeping existing, sorts newest first, caps at 200`
  - `filterItems keeps "New GLP-1 trial" and drops "Hospital parking update"`
- [ ] **Step 2:** Run `npm i fast-xml-parser && npx vitest run tests/news.test.ts`. Expected: FAIL.
- [ ] **Step 3:** Implement `fetch-news.mjs`. Guard the `main()` call with `if (import.meta.url === \`file://${process.argv[1]}\`)`.
- [ ] **Step 4:** Run the tests again. Expected: PASS. Then run `npm run news`. Expected: `src/data/news.json` contains items, and any failed feed is logged without a non-zero exit.
- [ ] **Step 5:** Write `news.astro` and `NewsList.astro`. Items show headline, source, date and a link (`rel="noopener" target="_blank"`), with client-side source filter chips. Hook the homepage's latest-5 list to the same component.
- [ ] **Step 6:** Commit `feat: add RSS news fetcher and news page`.

### Tasks 8–12: Research and write method content

One task per batch. Each batch uses the same steps:

- [ ] **Step 1:** Research each method with WebSearch and WebFetch. Collect effect sizes from RCTs or meta-analyses, FDA and EMA status with the check date, USD price ranges from several countries, review themes from forums and review sites (summarized, never copied), cautions, side effects, a fit and source per condition, and fits for women, men and kids.
- [ ] **Step 2:** Find media. For images, search Wikimedia Commons, Unsplash or Pexels. Save them to `public/images/methods/{slug}.webp` (≤ 200 KB) and record `credit`, `license` and `sourceUrl`. Where a picture explains the method better (surgery, drug mechanism), draw a simple SVG in `public/diagrams/{slug}.svg` using the colors from `tokens.css`. For videos, pick 1–2 YouTube videos from reputable sources (hospitals, NIH, universities).
- [ ] **Step 3:** Write `src/data/methods/{slug}.yaml`. Score safety per `docs/safety-rubric.md`. Run all prose through humanize-writing. Use short bullets and no jargon (or explain it in brackets).
- [ ] **Step 4:** Run `npm test && npm run build`. Expected: everything passes, and the schema rejects any missing source.
- [ ] **Step 5:** Commit `content: add <batch> methods`.

Batches (≥ 60 methods in total; the builder adds any significant method found during research):

- **Task 8: Medication.** Semaglutide injection, oral semaglutide, tirzepatide, liraglutide, orforglipron, retatrutide, CagriSema, other late-stage GLP-1 class drugs, phentermine/topiramate, naltrexone/bupropion, orlistat, setmelanotide, metformin (off-label). Mark `isNew` on the newest drugs.
- **Task 9: Surgery and endoscopic/devices.** Sleeve gastrectomy, RYGB, one-anastomosis bypass, SADI-S/duodenal switch, gastric band, revision surgery, ESG, intragastric balloon (endoscopic), swallowable balloon, gastric aspiration device, endoscopic bariatric embolization, other new devices found.
- **Task 10: Diet.** Calorie deficit, Mediterranean, DASH, low-carb, keto, intermittent fasting (16:8, 5:2), time-restricted eating, high-protein, plant-based, very-low-calorie diet (VLCD), meal replacements, portion control, low-fat, paleo.
- **Task 11: Exercise and behavior.** Walking/steps, HIIT, strength training, cardio, swimming, cycling, yoga, NEAT, CBT and behavior programs, commercial programs (WW, Noom), sleep improvement, stress management, mindful eating, habit tracking.
- **Task 12: Supplements and fads.** Fiber/psyllium, green tea extract, caffeine, apple cider vinegar, berberine ("nature's Ozempic"), garcinia, CLA, detox teas, juice cleanses, fat-burner pills, body wraps, cryolipolysis, liposuction (cosmetic, not weight loss). Fads that don't work get low effect scores and an honest verdict.

After Task 12, write the homepage "What's new this month" strip copy, and replace the fixture text left over from Task 2 in `semaglutide.yaml` and `walking.yaml` with real researched content.

### Task 13: Docs for updates

**Files:**
- Create: `docs/updating.md`
- Modify: `README.md`

- [ ] **Step 1:** Write `docs/updating.md`, the monthly procedure. Open Claude Code in the repo and ask it to "run the monthly refresh per docs/updating.md". It then, for each method with `lastChecked` older than 1 month: checks FDA and EMA status, new studies and prices; updates the YAML and `lastChecked`; adds newly found methods; runs `npm test && npm run build`; and shows a summary diff for owner review before commit and push. The README describes the project, the commands, how news updates automatically, and the DNS setup.
- [ ] **Step 2:** Commit `docs: add monthly update procedure`.

### Task 14: CI, link checks, deploy, launch

**Files:**
- Create: `.github/workflows/site.yml`, `.github/workflows/links.yml`

- [ ] **Step 1:** Write `site.yml`.
  - Triggers: `push` to `main`, `schedule: cron '0 6 * * *'` and `workflow_dispatch`.
  - Permissions: `contents: write`, `pages: write`, `id-token: write`.
  - Job `build`: checkout, `setup-node@v4` (node 22, npm cache), `npm ci`, `npm test`. Only for scheduled or dispatch runs, run `npm run news`, then commit `src/data/news.json` if it changed (`chore: update news`, using the github-actions bot identity). Then `npm run build` and `actions/upload-pages-artifact` (path `dist`).
  - Job `deploy`: `actions/deploy-pages`.
  - A commit made with `GITHUB_TOKEN` does not retrigger the workflow, so the scheduled run deploys in the same run.
- [ ] **Step 2: Broken-link checks.**
  - In `site.yml`, after `npm run build`, add `lycheeverse/lychee-action@v2` with args `--offline --no-progress 'dist/**/*.html'` and `fail: true`. This checks internal links and blocks the deploy if any are broken.
  - Create `.github/workflows/links.yml` for external links.
    - Triggers: `schedule: cron '0 7 * * 1'` (weekly) and `workflow_dispatch`.
    - Permissions: `issues: write`.
    - Steps: checkout, set up Node, `npm ci`, `npm run build`, then lychee with args `--no-progress --max-retries 2 --accept 200..=299,403,429 --exclude-path dist/pagefind 'dist/**/*.html'`, `fail: false`, and `output: ./lychee/out.md`.
    - Then, if `steps.lychee.outputs.exit_code != 0`, run `peter-evans/create-issue-from-file@v5` with the title "Broken links report" and the content file `./lychee/out.md`.
    - Uses only the built-in `GITHUB_TOKEN`.
  - Run locally: `npx --yes @lychee/lychee` is not on npm, so install it with `cargo install lychee` or the release binary if it's available. Otherwise rely on CI, and say so.
- [ ] **Step 3:** Run `npm test && npm run build` locally. Expected: PASS.
- [ ] **Step 3b: Owner review gate.** Run `npm run preview` and ask the owner to review the site, especially the safety ratings and guide results. Apply their fixes. Do not push before the owner approves.
- [ ] **Step 4:** After approval, run `gh repo create amir-qayyum-khan/fatloss --public --source . --push`, then `gh api -X POST repos/amir-qayyum-khan/fatloss/pages -f build_type=workflow`.
- [ ] **Step 5:** Tell the owner to add this DNS record at swiftwf.com: `CNAME  fatloss  →  amir-qayyum-khan.github.io`. Once DNS resolves, run `gh api -X PUT repos/amir-qayyum-khan/fatloss/pages -f cname=fatloss.swiftwf.com -F https_enforced=true`.
- [ ] **Step 6:** Verify. Run `gh run watch` (the workflow must succeed), then `curl -sI https://fatloss.swiftwf.com | head -1`. Expected: `HTTP/2 200` (only after DNS has propagated; before that, check `https://amir-qayyum-khan.github.io/fatloss/` may 404 because of the CNAME redirect, so use `gh api repos/amir-qayyum-khan/fatloss/pages` to confirm the status is `built`).
