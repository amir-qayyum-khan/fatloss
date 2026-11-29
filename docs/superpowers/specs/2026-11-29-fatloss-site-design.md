# FatLoss Site — Design

Date: 2026-11-29
Site: https://fatloss.swiftwf.com (GitHub Pages, custom domain)

## 1. Intent and why

People trying to lose weight face a flood of methods (diets, exercise plans, GLP-1 drugs like Ozempic, surgeries, devices, supplements) and little help working out which ones are safe *for them*. What's right depends on gender, age (adult or child), body type and health conditions such as diabetes, hernia, kidney or gall stones, PCOS, thyroid problems and heart disease.

The site helps a visitor find the safest, most effective options for their own situation. For each method it shows plainly how well it works, how safe it is, what it costs, what people say about it, what precautions to take, and what the side effects are. It gives new and emerging methods a prominent place and carries a regularly updated news list.

Success means a visitor (for example, a 45-year-old woman with type 2 diabetes and a hernia) can, within a minute, see which methods suit her, which to be careful with, which to avoid, and why, all in language she understands.

## 2. Goals

- Beautiful, modern, fast, mobile-first UI with excellent UX.
- Easy to understand: plain words, headings, short bullets. All prose is written or edited with the `humanize-writing` skill so it reads like a person wrote it.
- Rich media: licensed images, custom diagrams, embedded videos.
- A broad first-run research pass covering 60+ methods with real data and cited sources.
- A personal guide that gives a Best fit / Careful / Avoid shortlist.
- Full-text search and filters across all methods.
- A "New & Emerging" showcase (new drugs, surgical techniques, devices).
- An automatic news list from free RSS feeds.
- A monthly manual refresh, done by the owner in their own Claude Code session.
- Zero running cost, apart from the domain the owner already has.

## 3. Non-goals

- No user accounts, logins, comments or user-submitted reviews.
- No AI or LLM calls from the site or from the automatic jobs. No API keys or tokens of any kind.
- No backend, database or server.
- No ads, analytics or tracking.
- No languages other than English, for now.
- No selling, affiliate links or product promotion.

## 4. Anti-goals (failure even if it works)

- **Unsafe advice.** Giving drug doses, presenting risky methods without warnings, or pushing diets or drugs on children. Kids' content stays family- and doctor-led.
- **Legal exposure.** The owner must never receive a legal notice. That means:
  - No copyrighted images. Use only free-license images (Wikimedia Commons, Unsplash, Pexels, public-domain NIH/CDC) or diagrams we make ourselves. Record attribution for every image.
  - Videos are YouTube embeds only, never downloaded or rehosted.
  - Reviews are summarized in our own words with links to sources, never copied verbatim.
  - No claims like "X cures Y", and no endorsement of brands.
  - Every factual claim on a method page links to a source.
- **Legal-notice clutter.** Apart from the footer line and the Terms and Privacy pages, there are no disclaimer banners or pop-ups.
- **Hard to read.** No jargon walls and no dense paragraphs.
- **Collecting user data.** The guide's answers never leave the visitor's browser.

## 5. Constraints

- Hosting: GitHub Pages, deployed by GitHub Actions. Custom domain `fatloss.swiftwf.com` via a `CNAME` file in the repo, plus a CNAME DNS record at swiftwf.com pointing to `<github-user>.github.io` (the owner adds this record). Enforce HTTPS.
- Free tier only: GitHub Actions and Pages limits are well within need.
- Prices are approximate international ranges in USD, for example `$200–1,350 / month`, with a note on what drives the range.
- Footer on every page: "For education only. Check with your doctor before starting any method." plus links to Terms of Service and Privacy Policy.

## 6. Approaches considered

| Approach | Trade-off | Decision |
|---|---|---|
| **A. Astro static site** with content collections (one data file per method), Pagefind search, GitHub Actions build and deploy | Needs a build step, but GitHub runs it. Best speed and SEO. Small, reviewable data diffs. | **Chosen by owner** |
| B. Plain HTML + JS rendering JSON in the browser | No build step, but weak SEO and messy reuse of layout across 60+ pages | Rejected |
| C. Next.js static export, or Hugo | Next.js is heavier than needed. Hugo makes the interactive guide awkward. | Rejected |

## 7. What the owner decided

### 7.1 Personal guide (homepage hero)

Four quick steps:

1. I am: Woman / Man / Child (under 18).
2. Age, plus optional height and weight (BMI is calculated locally).
3. Health conditions (multi-select): diabetes (type 1 and type 2), hernia, kidney stones, gallstones, PCOS, thyroid, heart disease, high blood pressure, pregnancy or breastfeeding, joint problems, and others the research shows matter.
4. Preferences: Diet / Exercise / Medicine / Surgery / Devices, and budget ($ / $$ / $$$).

The result groups methods into **✅ Best fit**, **⚠ Careful** and **❌ Avoid**, each with a one-line reason. For example, "Heavy lifting / crunches: strains hernia".

- The rules are plain data (no AI), derived from published guidelines (ADA, NICE, AAP, Endocrine Society, ASMBS and similar). They live in the method files and in a rules file, and the guide shows each rule's source.
- Answers stay in the browser and are never sent anywhere.
- "Browse all methods" and search are always one tap away.

### 7.2 Method library

Searchable (Pagefind) and filterable by category, audience (women / men / kids), condition, cost band, safety rating, and status (Approved / In trials / Experimental).

Categories:

- Diet
- Exercise
- Behavior / lifestyle (sleep, stress, habit programs)
- Medication (GLP-1s and others)
- Surgery
- Endoscopic / devices
- Supplements
- Popular fads, clearly rated, including those that don't work

### 7.3 Method detail page (same layout for every method)

- **Header:** name, also-known-as names, category, status badge.
- **Key stats strip:** average weight loss (%), safety rating (1–5), price range in USD, time to results.
- **Media:** an image or diagram showing how it works, and embedded video(s).
- **How it works:** 2–3 plain lines.
- **Best for:** Women / Men / Kids, with age limits and notes.
- **Price range:** low to high in USD, and what changes the price.
- **Reviews & feedback summary:** what people like (👍), common complaints (👎), overall sentiment, links to sources.
- **⚠ Cautions (always visible):** must-do precautions, for example doctor supervision, protein intake, not stopping suddenly, not in pregnancy.
- **Side effects (always visible):** common ones, and rare but serious ones (shown in red).
- **Conditions:** per condition, whether the method helps, needs caution, or should be avoided, with the reason.
- **Research:** key studies (year, result, link).
- **Compare with:** related methods.
- **Last checked:** month and year.

### 7.4 New & Emerging showcase

A prominent homepage section plus its own page, with a "What's new this month" strip. It covers at least:

- **Drugs:** semaglutide (Ozempic, Wegovy, and oral Rybelsus/Wegovy pill), tirzepatide (Mounjaro, Zepbound), orforglipron, retatrutide, CagriSema, and other late-stage GLP-1 class drugs.
- **Surgery:** sleeve gastrectomy, gastric bypass (RYGB), SADI-S, revision surgery.
- **Endoscopic:** endoscopic sleeve gastroplasty (ESG), intragastric balloons (including swallowable ones).
- **Other new devices and techniques** found during research.

Each item's approval status is verified during research and dated.

### 7.5 Audience and condition pages

- **For Women:** PCOS, pregnancy, menopause, and considerations for women on GLP-1s and fertility.
- **For Men.**
- **For Kids:** family-based and doctor-led only, no diet or drug promotion, growth-safe framing, and the AAP 2023 guidance explained simply.
- **By Condition:** one page per condition.

### 7.6 News

- A scheduled GitHub Action (daily) fetches free public RSS feeds, such as PubMed searches on obesity and weight-loss topics, NIH, FDA press releases, and reputable health news sections.
- It stores only headline, date, source and link in a news data file, de-duplicates and caps the list, then commits and the site redeploys.
- There's no AI summarization and no API keys.
- The news page has source and topic filters. The homepage shows the latest items.
- A failed feed is skipped without breaking the build.

### 7.7 Legal pages

- **Terms of Service:** educational use only, not medical advice, no doctor–patient relationship, links to third-party sites, content may change.
- **Privacy Policy:** no cookies, no tracking, no data collected, and the guide's answers stay on the visitor's device. Mention that embedded YouTube videos follow YouTube's policy, and use `youtube-nocookie.com` embeds.

### 7.8 Content workflow

- **First run (this project):** a broad research pass using web search, with 60+ methods researched, cited and written in plain language (humanize-writing), plus the condition, audience and New & Emerging pages. The owner reviews before launch.
- **Automatic:** news only.
- **Monthly (manual):** the owner asks Claude Code in this repo to refresh. It finds new research, price and approval changes, updates the method files and bumps "Last checked", and the owner reviews the diff before pushing. Document this procedure in the repo README so any session can follow it.

### 7.9 Repo and review

- Repo: new public repo `amir-qayyum-khan/fatloss` (owner approved). Deployed as a project site with a custom domain, so the base path is `/`.
- No medical professional is available to review. The owner is the only reviewer. To compensate:
  - Every safety score and every guide rule cites an official guideline or study.
  - Nothing is rated without a source. Where evidence is unclear, the method goes to "Careful", not "Best fit".

### 7.10 Calls made by the designer (owner to check)

- **Safety rating (1–5):** one fixed rubric for all methods, based on how serious the worst common and rare risks are and how often they occur (5 = minimal risk, 1 = serious risk without supervision). The rubric is written into the repo, and each method page explains its score.
- **Approval status:** each method stores US (FDA) and EU (EMA) status separately, with the date checked. The badge shows the most advanced of the two, and the detail page shows both.
- **Kids:** medicines and surgery are never "Best fit" for children. They show as "Careful: age 12+/13+, specialist-led only", following AAP 2023. Diets for children appear only as family-based healthy-eating programs.
- **Conflicting rules:** the most cautious result wins (Avoid > Careful > Best fit). A method with no rule for the visitor's inputs goes to a neutral "Other options" group.
- **Launch scope:** all 60+ methods are researched and written before launch, following the owner's "gather as much as possible in the first run". The build can still be done in phases internally.

## 8. Left to the builder

- Visual design system (colors, type, spacing, dark mode), within "beautiful, calm, trustworthy, mobile-first" and WCAG AA accessibility.
- Exact data schema for methods, conditions and rules, plus build-time schema validation (Astro content collections with zod) so a bad data file fails the build instead of the site.
- Exact RSS feed list (must be free, public, keyless, reputable).
- How diagrams are made (inline SVG preferred).
- Exact Pagefind and filter UI.
- SEO details: meta tags, Open Graph, sitemap, structured data.
- Page URLs and slugs.
- Test approach: schema validation, guide rule tests, link check, build check in CI.
