# Nordic Clinical Almanac Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign `fatloss.swiftwf.com` into the **Nordic Clinical Almanac** visual system with self-hosted typography, drawn SVG iconography, a desktop split Personal Guide, and Emil Kowalski tactile/mobile-native interaction craft, verified on a live local preview server.

**Architecture:** Replace the flat system-font styling layer across Astro layouts, shared components, and pages with a self-hosted typography stack (`Source Serif 4`, `Source Sans 3`, `JetBrains Mono` in `public/fonts/`), a unified Nordic light/dark token palette (`src/styles/tokens.css`), an authored inline SVG icon component (`src/components/Icon.astro`), and a responsive split Personal Guide (`src/components/GuideForm.astro`) while keeping `src/lib/guide.ts`, `src/lib/schema.ts`, `src/lib/format.ts`, and all 69 YAML method files untouched.

**Tech Stack:** Astro 7, Pagefind 1.6, Vitest 5, self-hosted WOFF2 fonts via `impeccable font-fetch`, pure modern CSS (custom properties, `@media (hover: hover) and (pointer: fine)`, `prefers-reduced-motion`, `tabular-nums`, `env(safe-area-inset-*)`).

**Spec:** `docs/superpowers/specs/2026-12-04-nordic-almanac-redesign-design.md`

## Global Constraints

- Zero third-party requests: every font file lives in `public/fonts/` and is referenced via local `/fonts/...` URLs; zero Google Fonts `<link>` or external CDN references.
- Zero regressions to medical safety rules, child-safety rules, pregnancy clearing, source citations, footer disclaimer, `public/CNAME`, or `youtube-nocookie.com` embeds.
- Craft floor enforced on every touched file: zero eyebrows/kickers above headings, zero one-sided border bars (`border-left: 4px` / `border-top: 4px`) on rounded boxes, zero Unicode/emoji UI icons, zero nested cards, zero `transition: all`.
- Emil Kowalski interaction rules enforced globally: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, UI transitions `100–220ms`, `:active { transform: scale(0.97); }` on pressable controls, every `:hover` gated behind `@media (hover: hover) and (pointer: fine)`, `-webkit-tap-highlight-color: transparent`, `touch-action: manipulation`, `user-select: none` on controls only, `16px` minimum input/select font size, dual light/dark `<meta name="theme-color">`.
- Local CLI commands invoke Node entrypoints directly (`node node_modules/vitest/vitest.mjs run`, `node node_modules/astro/bin/astro.mjs build`, `node node_modules/pagefind/lib/runner/bin.cjs --site dist`) because `.npmrc` sets `bin-links=false`; keep `package.json` scripts standard for CI.
- Never mention Claude, Anthropic, AI, or any assistant in git commits, branches, or PRs; no `Co-Authored-By` lines.

## Review Focus

1. **Zero third-party font/network leak:** Built HTML/CSS in `dist/` must reference only local `/fonts/*.woff2` files that actually exist in `public/fonts/` and contain zero `fonts.googleapis.com` or `fonts.gstatic.com` URLs.
2. **Mobile touch & iOS Safari defects:** Inputs/selects must be `>= 16px`, every `:hover` rule must be wrapped in `@media (hover: hover) and (pointer: fine)`, `html` must set `-webkit-tap-highlight-color: transparent`, and `viewport-fit=cover` + dual `theme-color` tags must be present.
3. **Split Personal Guide state sync:** Switching sex (`woman` → `man`), entering age `< 18`, toggling conditions/preferences/budget, and clicking `Reset` must keep the sticky summary readout, `#bmi`, `#kid-note`, hidden pregnancy checkbox, tally pills, and `#guide-results` completely synchronized.
4. **Light/dark theme + Pagefind contrast:** Manual theme toggle must sync both `data-theme` and `<meta name="theme-color">` immediately, and Pagefind search inputs/highlights must stay readable (≥4.5:1) in both light and dark modes.
5. **Craft-floor compliance across all templates:** No leftover eyebrow above `<h1>`/`<h2>`/`<h3>`, no one-sided colored border bars, no Unicode UI glyphs (`✓`, `⚠`, `✕`, `👍`, `👎`), and no `transition: all` in `src/`.

---

### Task 1: Self-Hosted Fonts, Nordic Tokens, and Craft-Floor Guard Test

**Files:**
- Create: `public/fonts/*` (WOFF2 files via `impeccable font-fetch`)
- Create: `src/styles/fonts.css`
- Modify: `src/styles/tokens.css`
- Create: `tests/design-system.test.ts`

**Interfaces:**
- Produces: Local `/fonts/*.woff2` assets, `@font-face` declarations in `src/styles/fonts.css`, CSS custom properties in `src/styles/tokens.css` (`--font-display`, `--font-sans`, `--font-mono`, `--masthead-bg`, `--masthead-text`, `--masthead-muted`, `--masthead-border`, `--bg`, `--surface`, `--surface-2`, `--text`, `--text-muted`, `--border`, `--border-subtle`, `--accent`, `--accent-hover`, `--accent-soft`, `--accent-text`, `--link`, `--fit-best`/`-bg`/`-border`, `--fit-careful`/`-bg`/`-border`, `--fit-avoid`/`-bg`/`-border`, `--ease-out`, `--ease-in-out`, `--radius`, `--radius-sm`, `--radius-pill`, `--shadow-sm`, `--shadow`).

- [ ] **Step 1: Write failing design-system guard tests in `tests/design-system.test.ts`**

Write Vitest assertions checking:
- `src/styles/fonts.css` exists, declares `Source Serif 4`, `Source Sans 3`, and `JetBrains Mono`, contains zero `http://` or `https://` URLs, and every `/fonts/...` file referenced in `fonts.css` exists in `public/fonts/`.
- `src/styles/tokens.css` defines `--masthead-bg: #16322b` (case-insensitive), `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `-webkit-tap-highlight-color: transparent`, `::selection`, `caret-color`, and contains zero `transition: all`.

- [ ] **Step 2: Run test to verify it fails**

Run: `node node_modules/vitest/vitest.mjs run tests/design-system.test.ts`
Expected: FAIL (`fonts.css` missing, tokens missing).

- [ ] **Step 3: Fetch self-hosted WOFF2 fonts into `public/fonts/`**

Run:
- `/home/amir/.gemini/config/skills/impeccable/scripts/impeccable font-fetch "Source Serif 4" --weights 500,600,700 --out public/fonts`
- `/home/amir/.gemini/config/skills/impeccable/scripts/impeccable font-fetch "Source Sans 3" --weights 400,500,600,700 --out public/fonts`
- `/home/amir/.gemini/config/skills/impeccable/scripts/impeccable font-fetch "JetBrains Mono" --weights 500,600 --out public/fonts`

Write `src/styles/fonts.css` using the generated `@font-face` rules with `url('/fonts/...')` paths (strip leading `public`) and `font-display: swap`.

- [ ] **Step 4: Rewrite `src/styles/tokens.css` with Nordic Clinical Almanac palette, motion tokens, mobile-native baseline, and themed browser surfaces**

Implement all light + dark tokens from Spec §3.2–§3.3, plus:
- `html { -webkit-tap-highlight-color: transparent; -webkit-text-size-adjust: 100%; scroll-behavior: smooth; }`
- `::selection`, `caret-color: var(--accent)`, `scrollbar-color`
- `button, a, label.chip, summary { touch-action: manipulation; }`
- `button, label.chip, summary { user-select: none; -webkit-user-select: none; }`
- `input, select, textarea { font-size: max(1rem, 16px); }`
- `h1, h2, h3` using `var(--font-display)` with `text-wrap: balance` and more top margin than bottom margin; body prose using `var(--font-sans)`.
- Shared `.tabular` utility (`font-family: var(--font-mono); font-variant-numeric: tabular-nums;`).

- [ ] **Step 5: Run tests to verify Task 1 passes**

Run: `node node_modules/vitest/vitest.mjs run`
Expected: PASS (all tests including `tests/design-system.test.ts`).

- [ ] **Step 6: Commit Task 1**

```bash
git add public/fonts src/styles/fonts.css src/styles/tokens.css tests/design-system.test.ts
git commit -m "style: add self-hosted typography and Nordic almanac tokens"
```

---

### Task 2: Authored SVG Icon Component, Brand Favicon, and Nordic Masthead/Footer Shell

**Files:**
- Create: `src/components/Icon.astro`
- Modify: `public/favicon.svg`
- Modify: `src/layouts/Base.astro`
- Modify: `src/components/Footer.astro`
- Modify: `tests/design-system.test.ts`

**Interfaces:**
- Consumes: `src/styles/fonts.css`, `src/styles/tokens.css`.
- Produces: `Icon.astro` (`interface Props { name: IconName; size?: number; class?: string }`, where `IconName = 'check' | 'alert' | 'x' | 'dot' | 'sun' | 'moon' | 'search' | 'arrow-right' | 'arrow-left' | 'arrow-up-right' | 'thumbs-up' | 'thumbs-down' | 'sliders' | 'lock' | 'chevron-down'`).

- [ ] **Step 1: Add failing shell & icon checks to `tests/design-system.test.ts`**

Assert:
- `src/components/Icon.astro` exists and exports/supports all 15 `IconName` variants with `stroke-width="1.75"`.
- `src/layouts/Base.astro` imports `fonts.css`, includes `viewport-fit=cover`, dual `<meta name="theme-color">` tags matching `#16322B` and `#0A1713`, updates `theme-color` on theme toggle, and uses zero Unicode glyphs (`◐`, `☀`, `☾`, `✓`) for icons.

- [ ] **Step 2: Run test to verify it fails**

Run: `node node_modules/vitest/vitest.mjs run tests/design-system.test.ts`
Expected: FAIL.

- [ ] **Step 3: Create `src/components/Icon.astro` and update `public/favicon.svg`**

Author clean 20×20 geometric SVGs (`stroke="currentColor"`, `stroke-width="1.75"`, `stroke-linecap="round"`, `stroke-linejoin="round"`, `fill="none"`, `aria-hidden="true"`) in `src/components/Icon.astro`. Replace `public/favicon.svg` with a clean geometric `#16322B` emblem.

- [ ] **Step 4: Rebuild `src/layouts/Base.astro` and `src/components/Footer.astro`**

Implement the two-zone Nordic masthead (Spec §4.2):
- Deep forest-slate primary bar (`--masthead-bg`) with Brand mark + **Fat Loss Guide**, 5 primary nav links (`Guide`, `Methods`, `New & Emerging`, `Conditions`, `News`), right-side `Search` link (`/methods/#search`) + tactile theme toggle (`sun`/`moon` SVG via `Icon.astro`, `:active { transform: scale(0.97) }`, hover gated behind `@media (hover: hover) and (pointer: fine)`).
- Quiet chalk life-stage sub-bar (`Women`, `Men`, `Kids & teens`, `11 Health Conditions`) with active state highlighting and clean mobile horizontal scroll (`overscroll-behavior-x: contain`).
- Dual `<meta name="theme-color">` synced via inline script on page load and theme toggle (`sessionStorage` only).
- Safe-area padding (`env(safe-area-inset-top/bottom/left/right)`) on header and footer.
- Architectural `Footer.astro` preserving exact educational disclaimer copy and links.

- [ ] **Step 5: Run tests and Astro build check**

Run: `node node_modules/vitest/vitest.mjs run && node node_modules/astro/bin/astro.mjs check 2>&1 || node node_modules/astro/bin/astro.mjs build`
Expected: All Vitest tests pass; build succeeds.

- [ ] **Step 6: Commit Task 2**

```bash
git add src/components/Icon.astro public/favicon.svg src/layouts/Base.astro src/components/Footer.astro tests/design-system.test.ts
git commit -m "style: add SVG icon set and two-zone Nordic masthead"
```

---

### Task 3: Split Personal Guide & Homepage (`GuideForm.astro`, `index.astro`)

**Files:**
- Modify: `src/components/GuideForm.astro`
- Modify: `src/pages/index.astro`
- Modify: `tests/design-system.test.ts`

**Interfaces:**
- Consumes: `Icon.astro`, `MethodCard.astro`, `NewsList.astro`, `src/lib/guide.ts` (`bmi`, `evaluate`, `GuideMethod`, `Profile`).
- Produces: Split Personal Guide preserving DOM IDs `#guide`, `#guide-form`, `#guide-results`, `#bmi`, `#kid-note`, `#guide-error`, and live `#guide-summary` panel.

- [ ] **Step 1: Add failing homepage/guide craft checks to `tests/design-system.test.ts`**

Assert:
- `src/pages/index.astro` has NO `.eyebrow` class above `<h1>` and NO `border-left:` rule on `.strip-note`.
- `src/components/GuideForm.astro` has NO `border-left:` rule on `section[data-group]`, NO `transition: all`, gates `:hover` inside `@media (hover: hover) and (pointer: fine)`, includes `:active` `scale(0.97)` feedback, includes `@media (prefers-reduced-motion: reduce)`, and renders the live summary panel `#guide-summary`.

- [ ] **Step 2: Run test to verify it fails**

Run: `node node_modules/vitest/vitest.mjs run tests/design-system.test.ts`
Expected: FAIL.

- [ ] **Step 3: Upgrade `src/components/GuideForm.astro` to the Desktop Split Guide + Choreographed Verdict Ledger**

Implement Spec §4.3:
- Desktop (`≥62rem`) 2-column split: left step form (clean hairline-divided steps 1–4, tactile pressable chips with inline SVG checkmark, 16px+ inputs, live tabular `#bmi` and `#kid-note`), right sticky `#guide-summary` panel showing live profile chips (`Woman · Age 42 · BMI 27.4 · 2 conditions`), primary `Show my results` + `Reset` actions, privacy lock note (`Icon name="lock"`), and live verdict count jump pills once evaluated.
- Mobile (`<62rem`): clean single-column stack with smooth scroll into `#guide-results` on submit.
- Full-border tinted semantic verdict groups (`best`, `careful`, `avoid`, `other`) with SVG icons, tabular counts, and clean hairline-divided result rows (zero nested cards, zero left border bars).
- Non-uniform staggered entrance (`0ms / 45ms / 80ms / 105ms`, `220ms var(--ease-out)`, `6px` rise + fade) collapsing to clean opacity fade under `prefers-reduced-motion: reduce`.
- Synchronize `#guide-summary` on `input`, `reset`, and `submit` (including age `< 18` child override and pregnancy hiding/clearing).

- [ ] **Step 4: Upgrade `src/pages/index.astro`**

Remove the `.eyebrow` above `<h1>` and the gradient box hero. Open directly with editorial `Source Serif 4` `<h1>`, concise subtitle, inline trust/citation ledger strip, and immediate transition into `#guide`. Upgrade `New & Emerging` (full-border tinted monthly note), `Guides for your situation` (4-column hairline directory with SVG `arrow-right`), and `Latest news`.

- [ ] **Step 5: Run tests and build**

Run: `node node_modules/vitest/vitest.mjs run && node node_modules/astro/bin/astro.mjs build`
Expected: PASS.

- [ ] **Step 6: Commit Task 3**

```bash
git add src/components/GuideForm.astro src/pages/index.astro tests/design-system.test.ts
git commit -m "feat: redesign homepage and split personal guide with verdict ledger"
```

---

### Task 4: Shared Method & Reference Components (`MethodCard`, `StatStrip`, `StatusBadge`, `FitGroups`, `FitTable`, `NewsList`, `Media`, `VideoEmbed`)

**Files:**
- Modify: `src/components/MethodCard.astro`
- Modify: `src/components/StatStrip.astro`
- Modify: `src/components/StatusBadge.astro`
- Modify: `src/components/FitGroups.astro`
- Modify: `src/components/FitTable.astro`
- Modify: `src/components/NewsList.astro`
- Modify: `src/components/Media.astro`
- Modify: `src/components/VideoEmbed.astro`
- Modify: `tests/design-system.test.ts`

**Interfaces:**
- Consumes: `Icon.astro`, `tokens.css`.
- Produces: Unified Nordic almanac cards, tabular metric strips, non-nested fit groups/tables, and headline ledgers.

- [ ] **Step 1: Add failing component craft checks to `tests/design-system.test.ts`**

Assert across all `src/components/*.astro` files:
- Zero `border-left: 3px` or `border-left: 4px` rules.
- Zero `transition: all`.
- Zero raw Unicode UI icon characters (`✓`, `⚠`, `✕`, `👍`, `👎`, `↗`) in component templates (replaced by `Icon.astro`).

- [ ] **Step 2: Run test to verify it fails**

Run: `node node_modules/vitest/vitest.mjs run tests/design-system.test.ts`
Expected: FAIL.

- [ ] **Step 3: Redesign all 8 shared components**

- `MethodCard.astro`: Crisp hairline surface frame, title leads (category + New + `StatusBadge` grouped cleanly in metadata row below/beside without eyebrow-over-title feel), tabular `StatStrip` footer, fine-pointer hover elevation, `:active { transform: scale(0.99) }`.
- `StatStrip.astro`: Tabular `JetBrains Mono` metrics (`avgLossPct`, price, timeframe), crisp 5-segment horizontal safety bar (`role="img"` + `aria-label` preserved).
- `StatusBadge.astro`: Full-border semantic pill with `Icon.astro` status glyph.
- `FitGroups.astro`: Eliminates detached `.why` box — wraps `MethodCard` + reason in a single hairline container with an integrated lower band (no nested card, no left accent bar); uses `Icon.astro` for group icons and external source arrows.
- `FitTable.astro`: Clean full-border semantic rows (no `border-left: 4px`) with semantic badge pill + SVG icon + tabular alignment.
- `NewsList.astro`: Editorial ledger list with aligned tabular dates, tactile filter chips (`scale(0.97)` on `:active`, touch-safe hover), SVG `arrow-up-right`.
- `Media.astro` & `VideoEmbed.astro`: Clean hairline border frames, explicit aspect-ratio containers (`aspect-ratio: 16 / 9` on video, subtle framed surface on SVG diagrams) to prevent CLS.

- [ ] **Step 4: Run tests and build**

Run: `node node_modules/vitest/vitest.mjs run && node node_modules/astro/bin/astro.mjs build`
Expected: PASS.

- [ ] **Step 5: Commit Task 4**

```bash
git add src/components/ tests/design-system.test.ts
git commit -m "style: redesign method cards, stat strips, fit tables, and news list"
```

---

### Task 5: Method Library, Method Detail, Audience, Condition, Emerging, News & Legal Pages

**Files:**
- Modify: `src/pages/methods/index.astro`
- Modify: `src/pages/methods/[slug].astro`
- Modify: `src/pages/emerging.astro`
- Modify: `src/pages/women.astro`
- Modify: `src/pages/men.astro`
- Modify: `src/pages/kids.astro`
- Modify: `src/pages/conditions/index.astro`
- Modify: `src/pages/conditions/[slug].astro`
- Modify: `src/pages/news.astro`
- Modify: `src/pages/terms.astro`
- Modify: `src/pages/privacy.astro`
- Modify: `tests/design-system.test.ts`

**Interfaces:**
- Consumes: Updated `Base.astro`, `Icon.astro`, and all Task 4 components.

- [ ] **Step 1: Extend `tests/design-system.test.ts` to cover all `src/pages/**/*.astro` files**

Assert across all pages:
- Zero `.eyebrow` elements above `<h1>`.
- Zero `border-left: 4px` or `border-top: 4px` one-sided bars on rounded boxes.
- Zero raw Unicode UI icon glyphs (`👍`, `👎`, `⚠`, `✓`) in page markup.
- Zero `transition: all`.

- [ ] **Step 2: Run test to verify it fails**

Run: `node node_modules/vitest/vitest.mjs run tests/design-system.test.ts`
Expected: FAIL.

- [ ] **Step 3: Redesign `src/pages/methods/index.astro` and `src/pages/methods/[slug].astro`**

- `methods/index.astro`: Clean editorial header, Pagefind search tuned for both light & dark Nordic tokens (≥4.5:1 input, clear button, and `<mark>` contrast), collapsible filter panel with SVG `sliders` icon, active filter count badge, tactile chips (`scale(0.97)`), and clean 3-column grid.
- `methods/[slug].astro`: Breadcrumb with SVG `arrow-left`, `<h1>` leading directly (category pill + New pill + `StatusBadge` sitting cleanly in the subtitle bar below `<h1>`), 4-column `StatStrip`, full-border amber `Cautions` panel with SVG `alert`, two-column `Reviews & feedback` with SVG `thumbs-up`/`thumbs-down`, `Side effects` with red-tinted serious tags, `FitTable` sections, cited `Research` ledger, and tactile `Compare with` links.

- [ ] **Step 4: Redesign `emerging.astro`, `women.astro`, `men.astro`, `kids.astro`, `conditions/index.astro`, `conditions/[slug].astro`, `news.astro`, `terms.astro`, `privacy.astro`**

- Replace `border-top: 4px` on `conditions/[slug].astro` callouts with full semantic borders + tinted backgrounds + SVG icons (`check` / `alert`).
- Unify editorial `.page-head`, hairline topic panels, touch-safe hover states on `conditions/index.astro` directory cards, and readable 68ch prose measure on `terms.astro` and `privacy.astro`.

- [ ] **Step 5: Run full test suite + production build + Pagefind index**

Run:
```bash
node node_modules/vitest/vitest.mjs run
node node_modules/astro/bin/astro.mjs build && node node_modules/pagefind/lib/runner/bin.cjs --site dist
```
Expected: All Vitest tests pass; 69+ pages built; Pagefind indexes all method pages cleanly.

- [ ] **Step 6: Commit Task 5**

```bash
git add src/pages/ tests/design-system.test.ts
git commit -m "style: unify library, method detail, audience, condition, and legal pages"
```

---

### Task 6: Verification, Impeccable Finish Audit, `DESIGN.md`, and Live Local Preview

**Files:**
- Create: `DESIGN.md`
- Create: `.impeccable/design.json`
- Verify: `dist/`, `.impeccable/review/`

- [ ] **Step 1: Add build-output privacy check in `tests/design-system.test.ts`**

Verify `dist/index.html` and built CSS bundles contain zero `fonts.googleapis.com` or `fonts.gstatic.com` references and that `dist/fonts/` contains the bundled WOFF2 files.

- [ ] **Step 2: Run Impeccable static detector on all modified UI files**

Run:
`/home/amir/.gemini/config/skills/impeccable/scripts/impeccable detect --json src/styles/tokens.css src/layouts/Base.astro src/pages/index.astro src/components/GuideForm.astro src/components/MethodCard.astro src/pages/methods/index.astro src/pages/methods/[slug].astro`
Fix any mechanical findings in one batch and re-verify.

- [ ] **Step 3: Start local Astro preview server (`http://localhost:4321`) and run rendered viewport verification**

Start preview daemon:
`node node_modules/astro/bin/astro.mjs preview --port 4321 --host 127.0.0.1`
Run Impeccable viewport & capture check:
`/home/amir/.gemini/config/skills/impeccable/scripts/impeccable first-viewport http://127.0.0.1:4321 --thesis "main h1" --action "#guide-form button[type='submit']" --capture .impeccable/review`
Also inspect desktop (`1440px`) and mobile (`390px`) captures in both light and dark modes (plus `/methods/`, `/methods/semaglutide/`, and interactive Personal Guide submit state), fixing any visual/layout/contrast defect in one batch.

- [ ] **Step 4: Run fresh Impeccable finish review & generate `DESIGN.md` + `.impeccable/design.json`**

Spawn a fresh reviewer subagent against the captures, surface brief Direction Contract, and `craft-floor.md` to confirm `ship` verdict; then write `DESIGN.md` and `.impeccable/design.json` capturing the built Nordic Clinical Almanac tokens, typography, motion curves, and component grammar (following `/home/amir/.gemini/config/skills/impeccable/reference/document.md`).

- [ ] **Step 5: Run final verification suite & keep dev preview running**

Run:
```bash
node node_modules/vitest/vitest.mjs run
node node_modules/astro/bin/astro.mjs build && node node_modules/pagefind/lib/runner/bin.cjs --site dist
```
Commit `DESIGN.md`, `.impeccable/design.json`, and any finish fixes cleanly (zero AI mentions in commit messages). Ensure the preview server is live at `http://localhost:4321` for the user to inspect immediately.
