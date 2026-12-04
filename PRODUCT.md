# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Everyday adults comparing weight-loss options (diets, exercise, habit programs, GLP-1 medications, surgeries, endoscopic devices, supplements, and fads) — especially people managing health conditions such as diabetes, hernia, kidney or gall stones, PCOS, thyroid disease, heart disease, high blood pressure, joint issues, or pregnancy/breastfeeding — plus parents researching safe, family- and doctor-led guidance for children and teens.

## Product Purpose

Help a visitor work out within one minute which of 69 weight-loss methods are **Best fit**, **Careful**, or **Avoid** for their specific age, sex, optional BMI, budget, preferences, and health conditions — and inspect every method in plain language covering expected weight loss, 1–5 safety rating, approximate USD price range, how it works, likes/complaints, always-visible cautions and side effects, condition rules, and cited research.

## Positioning

A 100% private, zero-ad, zero-affiliate, plain-language clinical-evidence guide: every safety rating and fit rule is deterministic data cited to published guidelines (ADA, NICE, AAP 2023, Endocrine Society, ASMBS, FDA/EMA), and personal guide inputs never leave the visitor's browser.

## Operating Context

- Astro 7 static site deployed on GitHub Pages at `https://fatloss.swiftwf.com`, with Pagefind client-side full-text search and daily RSS-powered news refresh via GitHub Actions.
- Zero backend, zero accounts, zero API keys, zero analytics/cookies, zero third-party requests (any custom fonts must be self-hosted/bundled locally; no Google Fonts CDN).
- Local drive disables symlinks (`bin-links=false` in `.npmrc`), so tools run via `node node_modules/...` locally while keeping `package.json` scripts standard for CI.

## Capabilities and Constraints

- **Personal guide (`src/components/GuideForm.astro`, `src/lib/guide.ts`):** 4-step deterministic browser-only form computing optional BMI and sorting all 69 methods into Best fit / Careful / Avoid / Over budget using local `/guide-data.json`.
- **Method library & detail pages (`src/pages/methods/`):** Pagefind search, multi-facet filters, and standardized method detail layout across 69 YAML method files.
- **Audience, condition, emerging & news pages:** `/women/`, `/men/`, `/kids/`, `/conditions/`, `/conditions/[slug]/`, `/emerging/`, `/news/`, `/terms/`, `/privacy/`.
- **Strict medical & legal guardrails:** No drug doses, no "X cures Y", no brand endorsement (brand names only as "also known as"), kids never receive "Best fit" for medication or surgery (Careful, min age 12/13, specialist-led only), every factual claim cites a source, no disclaimer popups/banners beyond the footer line and Terms/Privacy pages, free-license media only with attribution, `youtube-nocookie.com` embeds only.
- **No AI/LLM calls, no tracking, no third-party font CDNs.**

## Brand Commitments

- Name: **Fat Loss Guide** (`fatloss.swiftwf.com`).
- Voice: Plain words, short headings and bullets, calm, trustworthy, non-judgmental, human-readable prose.
- Light and dark mode support with manual toggle preserved (using `sessionStorage` only, no cookies).

## Evidence on Hand

- 69 researched and cited YAML method entries in `src/data/methods/`.
- 11 condition entries in `src/data/conditions/`.
- Daily RSS news feed data in `src/data/news.json`.
- 3 custom inline-style SVG diagrams in `public/diagrams/` (`glp1.svg`, `bariatric-surgery.svg`, `endoscopic-device.svg`) and `public/favicon.svg`.
- No clinician review has been performed yet — do not fabricate doctor endorsements, clinical badges, testimonials, or user counts.

## Product Principles

- **Safety before persuasion:** Always keep cautions, serious side effects, child guardrails, and "Avoid" rationales unmistakable and un-hidden.
- **One-minute clarity:** A visitor with complex health conditions should reach a tailored, understandable shortlist without hunting through jargon.
- **Radical privacy:** Zero cookies, zero analytics, zero third-party font/script beacons; personal inputs stay strictly on-device.
- **Comparable structure:** Every method presents the same core facts (results, safety 1–5, USD price, timeframe, cautions, side effects, conditions, research) so comparisons are fair.

## Accessibility & Inclusion

- WCAG AA contrast minimum in both light and dark modes.
- Mobile-first usability on real touch hardware, full keyboard accessibility, `prefers-reduced-motion` support, and never disabling browser zoom.
