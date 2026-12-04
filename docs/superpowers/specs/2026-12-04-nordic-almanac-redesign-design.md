# Nordic Clinical Almanac — Visual & Interaction Redesign Spec

Date: 2026-12-04
Site: `https://fatloss.swiftwf.com`
Direction: **Nordic Clinical Almanac** (`seed:31f98b44eb6fb86b`, `mode: read`, `buildPath: code`)
Product truth: `PRODUCT.md`, `docs/superpowers/specs/2026-11-29-fatloss-site-design.md`, `docs/HANDOFF.md`

## 1. Intent & Goals

Elevate `fatloss.swiftwf.com` from a default system-font card site into a calm, authoritative, Scandinavian public-health reference handbook ("Nordic Clinical Almanac") combining `impeccable` craft-floor discipline with `emil-design-eng`, `choreograph`, and `mobile-native` interaction craft.

Success criteria:
- First-time visitors immediately recognize a trustworthy, editorial public-health reference — never a generic wellness SaaS template.
- Desktop visitors can configure the 4-step Personal Guide while watching a live sticky summary & verdict tally update beside it; mobile visitors get a fast, native-feeling touch experience with zero sticky hovers, zero tap flashes, and zero input zoom.
- Zero third-party network requests: all typography is self-hosted locally in `public/fonts/` (`@font-face`), preserving strict privacy.
- All 69 method pages, 11 condition pages, audience pages, New & Emerging, News, Pagefind search, dark/light themes, and all 43 Vitest tests continue to work without regressions.

## 2. Hard Constraints (Non-Negotiable)

- Preserve all medical safety rules (`src/lib/guide.ts`, `src/lib/schema.ts`, `src/lib/audience.ts`), child-safety framing (no "Best fit" for medication/surgery under 18), pregnancy hiding/clearing logic, and source citations.
- Never add drug doses, "X cures Y" claims, brand endorsements, disclaimer popups/banners, cookies, analytics, API keys, or third-party font CDNs.
- Keep `public/CNAME`, `Footer.astro` educational disclaimer + Terms/Privacy links, and `youtube-nocookie.com` embeds intact.
- Keep `package.json` scripts standard for CI; locally invoke `node node_modules/...` (drive disables symlinks via `.npmrc` `bin-links=false`).
- Never mention AI assistants in git commits, branches, or PRs.
- Craft-floor bans strictly enforced:
  - Zero eyebrows/kickers above headings (`<h1>`, `<h2>`, `<h3>`).
  - Zero one-sided colored border bars (`border-left: 4px`, `border-top: 4px`) on rounded boxes — use full semantic borders + subtle tinted surfaces + drawn SVG icons.
  - Zero Unicode glyphs or emojis (`✓`, `⚠`, `✕`, `◐`, `☀`, `☾`, `👍`, `👎`, `→`, `↗`, `←`) standing in for UI icons — use `src/components/Icon.astro`.
  - Zero nested cards (e.g., detached `.why` boxes or card-inside-card stacks).
  - Zero `transition: all`; every UI transition uses explicit properties (`100–220ms`) and custom easing.

## 3. Visual System & Tokens

### 3.1 Self-Hosted Typography (`public/fonts/` + `src/styles/fonts.css`)

Downloaded locally via `impeccable font-fetch` into `public/fonts/` with `font-display: swap`:
- **Display & Headings (`--font-display`):** `Source Serif 4` (weights `500, 600, 700`) — authoritative Nordic editorial clarity, `text-wrap: balance`, tracking `-0.02em`.
- **Body & UI (`--font-sans`):** `Source Sans 3` (weights `400, 500, 600, 700`) — calm public-health reading column (`1.03125rem` / `16.5px`, line-height `1.65`, measure `65–72ch`).
- **Clinical Data (`--font-mono`):** `JetBrains Mono` (weights `500, 600`) — strictly for tabular figures (`% loss`, `4/5`, `$USD`, `BMI`, dates, counts) with `font-variant-numeric: tabular-nums`; never for prose.

### 3.2 Color Tokens (`src/styles/tokens.css`)

All text meets WCAG AA+ (≥4.5:1 body, ≥3:1 large text) in both light and dark modes. Secondary text on the forest-slate masthead is tinted from the masthead hue, never neutral gray.

| Token | Light | Dark | Role |
|---|---|---|---|
| `--bg` | `#F5F6F4` | `#0F1412` | Page chalk/nocturnal ground |
| `--surface` | `#FFFFFF` | `#161E1B` | Primary reading panels & cards |
| `--surface-2` | `#EBEFEA` | `#1E2824` | Quiet secondary bands & table headers |
| `--masthead-bg` | `#16322B` | `#0A1713` | Committed Nordic forest-slate masthead |
| `--masthead-text` | `#F3F6F4` | `#ECF2EE` | Masthead primary text |
| `--masthead-muted` | `#B7C9C2` | `#94ACA3` | Forest-tinted secondary masthead text |
| `--masthead-border` | `#264A40` | `#22362E` | Masthead hairlines & controls |
| `--text` | `#131D1A` | `#ECF2EE` | Primary ink |
| `--text-muted` | `#475952` | `#A4B5AE` | Secondary ink |
| `--border` | `#D4DDD8` | `#2A3731` | Structural hairline rules |
| `--border-subtle` | `#E5EBE7` | `#212C27` | Internal dividers |
| `--accent` | `#165E4B` | `#4CC39B` | Primary interactive pine |
| `--accent-hover` | `#10493A` | `#66D1AD` | Hover interactive pine |
| `--accent-soft` | `#E4F0EC` | `#153028` | Selected/highlight tint |
| `--accent-text` | `#FFFFFF` | `#071510` | Text on `--accent` |
| `--link` | `#125442` | `#6ED4B2` | Text links |
| `--fit-best` / `-bg` / `-border` | `#0F6B48` / `#E9F5EF` / `#B7DEC9` | `#4DD197` / `#122920` / `#23523F` | Best fit signal |
| `--fit-careful` / `-bg` / `-border` | `#944F00` / `#FDF4E6` / `#EBCFA4` | `#F2B449` / `#2B2110` / `#59421D` | Careful signal |
| `--fit-avoid` / `-bg` / `-border` | `#B42318` / `#FCECEB` / `#EAB9B5` | `#FF857D` / `#2D1616` / `#5C2A29` | Avoid / serious signal |

### 3.3 Motion, Elevation & Browser Surfaces

- `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`
- `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`
- `--radius: 10px`, `--radius-sm: 7px`, `--radius-pill: 999px` (crisper print-handbook geometry than bubbly 18px SaaS boxes).
- Subtle offset shadows (`--shadow-sm`, `--shadow`) used sparingly; primary separation comes from `1px solid var(--border)` rules and surface value shifts.
- Browser surfaces themed: `::selection`, `caret-color: var(--accent)`, `scrollbar-color`, crisp `2.5px` `:focus-visible` outlines, `text-underline-offset: 3px`, `font-variant-numeric: tabular-nums`.

## 4. Component & Page Architecture

### 4.1 Authored Icon Set & Favicon (`src/components/Icon.astro`, `public/favicon.svg`)
- `Icon.astro` renders clean, single-weight (`1.75px` stroke, `20x20` viewBox, `aria-hidden="true"`) inline SVGs for: `check`, `alert`, `x`, `dot`, `sun`, `moon`, `search`, `arrow-right`, `arrow-left`, `arrow-up-right`, `thumbs-up`, `thumbs-down`, `sliders`, `lock`, `chevron-down`.
- `public/favicon.svg` replaced with a crisp geometric forest-slate Nordic emblem (`#16322B` rounded square with clean leaf/check mark).

### 4.2 Two-Zone Nordic Masthead & Footer (`src/layouts/Base.astro`, `src/components/Footer.astro`)
- **Primary forest-slate masthead (`#16322B`):** Brand mark + **Fat Loss Guide**, 5 primary links (`Guide`, `Methods`, `New & Emerging`, `Conditions`, `News`), right-side quick `Search` link (`/methods/#search`) + tactile `Light/Dark` toggle button with SVG `sun`/`moon` icons.
- **Secondary chalk chapter bar (`--surface-2`, 1px bottom border):** Compact horizontal index (`By life stage:` `Women` · `Men` · `Kids & teens` · `11 Health Conditions`), horizontally scrollable without page overflow on narrow phones (`overscroll-behavior-x: contain`).
- **Mobile-native head & chrome:** `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />`, dual `<meta name="theme-color" media="(prefers-color-scheme: ...)" content="#16322B / #0A1713" />` updated dynamically on manual theme toggle, safe-area inset padding on header/footer.
- **Footer:** Calm architectural band preserving exact disclaimer copy and links.

### 4.3 Homepage & Split Personal Guide (`src/pages/index.astro`, `src/components/GuideForm.astro`)
- **Editorial opening (no eyebrow, no boxed gradient hero):** Direct `Source Serif 4` `<h1>Find weight-loss methods that fit you</h1>`, concise subtitle (`max-width: 60ch`), horizontal plain-fact ledger strip (`69 methods · Cited to ADA, NICE, AAP & FDA · Answers stay on your device`), and secondary navigation links (`Browse all 69 methods`, `Search`).
- **Split Personal Guide (`GuideForm.astro`):**
  - Desktop (`≥62rem`): Two-column grid — **Left (1.15fr):** clean hairline-separated 4-step form (1. I am, 2. About me with live tabular BMI pill + under-18 notice, 3. Health conditions, 4. Preferences & Budget); **Right (0.85fr, sticky `top: 5.5rem`):** **Live Profile & Shortlist Summary Panel** displaying the active selections in real time (`Woman · Age 42 · BMI 27.4 · 2 conditions`), primary `Show my results` / `Reset` controls, privacy lock note, and — once evaluated — clickable tabular verdict tally pills (`Best fit`, `Careful`, `Avoid`, `Over budget`) that jump directly to each verdict group below.
  - Mobile (`<62rem`): Single-column natural flow with tactile full-width primary CTA and smooth scroll to `#guide-results` on submit.
  - **Verdict Ledger (`#guide-results`):** Full-border semantic group panels (`--fit-best-border` / `--fit-careful-border` / `--fit-avoid-border`) with soft tinted header bands, SVG status icon, tabular count badge, and hairline-divided scannable method rows (no nested boxy cards inside cards).
  - **Authored choreography (`choreograph`):** Only the 4 verdict groups use a shrinking non-uniform reveal (`0ms`, `45ms`, `80ms`, `105ms`, `220ms var(--ease-out)`, `opacity` + `6px` rise), collapsing to instant fade under `prefers-reduced-motion: reduce`.
  - All existing DOM IDs (`#guide`, `#guide-form`, `#guide-results`, `#bmi`, `#kid-note`, `#guide-error`) and `src/lib/guide.ts` evaluation logic stay 100% intact.
- **Below-the-fold homepage sections:**
  - `New & Emerging` with full-border tinted "What's new this month" editorial note (no left bar) + 3-column `MethodCard` grid.
  - `Guides for your situation`: clean 4-column hairline-framed directory index with SVG `arrow-right`.
  - `Latest news`: compact editorial headline ledger with aligned tabular dates.

### 4.4 Method Cards, Library, Detail & Reference Pages
- **`MethodCard.astro` & `StatStrip.astro`:** Clean `1px solid var(--border)` surface card with subtle fine-pointer hover elevation (`@media (hover: hover) and (pointer: fine)`). Title leads cleanly (no eyebrow above `<h3>`); category, "New", and approval `StatusBadge` sit together in a tidy metadata row; bottom `StatStrip` displays tabular `JetBrains Mono` values and a crisp 5-segment safety bar.
- **`StatusBadge.astro`:** Semantic full-border pill with SVG indicator icon and accessible title/detail.
- **`methods/index.astro`:** Integrated Pagefind search styled for light & dark Nordic tokens (WCAG AA contrast on input, clear button, and `<mark>` highlights) + collapsible filter panel showing active filter count and tactile filter chips.
- **`methods/[slug].astro`:** Clean reading layout (`max-width: 54rem`, prose `68ch`) with zero eyebrow above `<h1>` (category + New + `StatusBadge` directly under `<h1>`), 4-column `StatStrip`, full-border amber `Cautions` callout (no left bar), red-tinted `Rare but serious` tags, non-nested `FitTable` rows (full semantic border + pill + SVG icon), two-column `Reviews & feedback` with SVG thumbs-up/down, cited `Research` list, and `Compare with` chips.
- **`FitGroups.astro` & `FitTable.astro`:** Eliminates detached `.why` boxes under cards — when a method has a condition/audience reason (`i.text`), it renders as a unified lower divider band inside the same outer hairline frame (zero nested cards, zero left border bars).
- **`women.astro`, `men.astro`, `kids.astro`, `conditions/index.astro`, `conditions/[slug].astro`, `emerging.astro`, `news.astro`, `terms.astro`, `privacy.astro`:** Updated to shared Nordic Almanac typography, spacing, full-border callouts, SVG icons, and touch-safe hover rules.

## 5. Emil Kowalski Craft & Mobile-Native Checklist

- **Press feedback:** `:active { transform: scale(0.97); }` (`120ms var(--ease-out)`) on all buttons, chips, theme toggle, and interactive links styled as buttons/cards.
- **Hover capability gating:** Every `:hover` style wrapped in `@media (hover: hover) and (pointer: fine)` so touch devices never get stuck hover states.
- **Mobile-native baseline (`tokens.css` + `Base.astro`):**
  - `html { -webkit-tap-highlight-color: transparent; -webkit-text-size-adjust: 100%; }`
  - `button, a, label.chip, summary { touch-action: manipulation; }`
  - `button, label.chip, summary { user-select: none; -webkit-user-select: none; }` (never on `body`)
  - `input, select, textarea { font-size: max(1rem, 16px); }` (prevents iOS Safari auto-zoom without disabling pinch-zoom)
  - `viewport-fit=cover` + `env(safe-area-inset-*)` on header/footer
  - Explicit `aspect-ratio` / dimensions on media/diagrams + `tabular-nums` on dynamic counters to prevent CLS.

## 6. Verification & Impeccable Finish Contract

- Unit & schema tests: `node node_modules/vitest/vitest.mjs run` (all 43 existing tests + new craft/token/build verification tests pass).
- Production build + search index: `node node_modules/astro/bin/astro.mjs build && node node_modules/pagefind/lib/runner/bin.cjs --site dist`.
- Design detector: `impeccable detect --json` on modified UI files (resolve all mechanical findings).
- Rendered visual verification: `impeccable first-viewport` / browser captures at desktop (`1440px`) and mobile (`390px`) in light and dark modes, plus interactive Personal Guide states.
- Documentation finish: author `DESIGN.md` and `.impeccable/design.json` from the built system.
- Local preview: run Astro preview server on `http://localhost:4321` so both UI and Pagefind search work live.
