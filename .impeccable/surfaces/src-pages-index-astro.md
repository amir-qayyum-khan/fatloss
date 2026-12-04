---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/layouts/Base.astro","src/styles/tokens.css","src/components/GuideForm.astro","src/components/MethodCard.astro","src/pages/methods/index.astro","src/pages/methods/[slug].astro"]
---

# Surface Brief: Fat Loss Guide (`src/pages/index.astro` & Shared Design System)

- **Mode:** `read`
- **Build path:** `code`
- **Scope:** Homepage personal guide, site shell (`Base.astro`, `Footer.astro`), design tokens (`tokens.css`, `fonts.css`), icon set (`Icon.astro`), method library & detail pages, audience/condition/emerging/news pages.
- **Audience & job:** Adults and parents comparing 69 weight-loss methods who need a safe, evidence-cited **Best fit / Careful / Avoid** shortlist in under one minute with zero data leaving their browser.
- **Constraints:** Preserve all deterministic `guide.ts` rules, medical/child safety guardrails, WCAG AA light & dark contrast, zero third-party font/CDN requests (self-hosted WOFF2 only), and zero disclaimer popups.

## Direction contract

- **THESIS:** Treats weight-loss comparison as an authoritative Scandinavian public-health handbook — calm, high-contrast reading columns framed by a committed deep forest-slate masthead and a split interactive shortlist — refusing the generic mint-card wellness SaaS template.
- **OWN-WORLD:** Cool archival chalk ground (`#F5F6F4`) and pure white reading panels (`#FFFFFF`) in light mode (nocturnal pine-slate `#0F1412`/`#161E1B` in dark), anchored by a committed deep forest-slate masthead (`#16322B` / `#0A1713`), self-hosted `Source Serif 4` headings, `Source Sans 3` prose, `JetBrains Mono` strictly for tabular metrics, single-weight SVG icons, hairline borders instead of heavy shadows, and full-border tinted clinical fit signals (Emerald / Amber / Crimson) with zero one-sided border bars and zero eyebrows above headings.
- **STORY:** Within seconds the visitor sees 69 evidence-cited methods and private local calculation, selects their sex/age/conditions/preferences on the left while a sticky summary tracks their profile on the right, clicks once to inspect a choreographed Best fit / Careful / Avoid Verdict Ledger, and drills into any comparable method monograph.
- **FIRST VIEWPORT:** Two-zone masthead (forest-slate primary bar with 5 nav links + search + theme toggle over a quiet chalk life-stage sub-bar) opens directly onto a balanced `Source Serif 4` `<h1>` ("Find weight-loss methods that fit you"), concise subtitle, inline trust strip, and the top of the two-column Split Personal Guide above the fold on 1440px desktop (single-column flow on 390px mobile) with the primary `Show my results` action immediately visible.
- **FORM:** Nordic Clinical Almanac (candidate 1 of 7 — Impeccable's Pick, user-selected from degraded roll), `seed:31f98b44eb6fb86b`.
- **FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
