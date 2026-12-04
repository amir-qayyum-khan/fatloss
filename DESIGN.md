---
name: Fat Loss Guide
description: Nordic Clinical Almanac — calm, authoritative public-health weight-loss reference with self-hosted editorial typography and privacy-first local evaluation.
colors:
  primary-pine: "#165E4B"
  primary-pine-hover: "#10493A"
  primary-pine-soft: "#E4F0EC"
  forest-masthead: "#16322B"
  forest-masthead-dark: "#0A1713"
  forest-masthead-border: "#264A40"
  forest-masthead-muted: "#B7C9C2"
  archival-chalk: "#F5F6F4"
  paper-white: "#FFFFFF"
  linen-band: "#EBEFEA"
  spruce-ink: "#131D1A"
  slate-muted: "#475952"
  hairline-border: "#D4DDD8"
  hairline-subtle: "#E5EBE7"
  emerald-best: "#0F6B48"
  emerald-best-bg: "#E9F5EF"
  emerald-best-border: "#B7DEC9"
  amber-careful: "#944F00"
  amber-careful-bg: "#FDF4E6"
  amber-careful-border: "#EBCFA4"
  crimson-avoid: "#B42318"
  crimson-avoid-bg: "#FCECEB"
  crimson-avoid-border: "#EAB9B5"
typography:
  display:
    fontFamily: "Source Serif 4, Georgia, Times New Roman, serif"
    fontSize: "2.75rem"
    fontWeight: 700
    lineHeight: 1.18
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Source Serif 4, Georgia, Times New Roman, serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.18
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Source Serif 4, Georgia, Times New Roman, serif"
    fontSize: "1.15rem"
    fontWeight: 600
    lineHeight: 1.24
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1.03125rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.84rem"
    fontWeight: 600
    lineHeight: 1.35
    fontFeature: "'tnum' 1"
rounded:
  sm: "7px"
  md: "10px"
  pill: "999px"
spacing:
  xs: "0.45rem"
  sm: "0.75rem"
  md: "1.25rem"
  lg: "2.25rem"
  xl: "3.25rem"
components:
  button-primary:
    backgroundColor: "{colors.primary-pine}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.sm}"
    padding: "0.72rem 1.25rem"
  button-primary-hover:
    backgroundColor: "{colors.primary-pine-hover}"
  button-secondary:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.slate-muted}"
    rounded: "{rounded.sm}"
    padding: "0.72rem 1rem"
  chip-default:
    backgroundColor: "{colors.archival-chalk}"
    textColor: "{colors.spruce-ink}"
    rounded: "{rounded.pill}"
    padding: "0.4rem 0.85rem"
  chip-selected:
    backgroundColor: "{colors.primary-pine}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.pill}"
  card:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.spruce-ink}"
    rounded: "{rounded.md}"
    padding: "1.15rem 1.2rem"
---

# Design System: Fat Loss Guide

## Overview

**Creative North Star: "Nordic Clinical Almanac"**

The Fat Loss Guide visual system treats personal weight-loss comparison like an authoritative Scandinavian public-health handbook: calm, sober, evidence-cited, and structurally disciplined. Instead of glossy gradient hero banners or floating pastel wellness cards, pages open directly onto high-contrast editorial typography anchored beneath a deep forest-slate masthead.

Every surface, border, icon, and interaction serves clinical clarity and strict zero-tracking privacy. Typography is self-hosted locally in `public/fonts/`, numeric comparisons align strictly in tabular figures, semantic verdicts communicate safely via full-border containers and authored single-weight icons, and interactive controls feel crisp on touch screens as well as desktop pointers.

**Key Characteristics:**
- Deep forest-slate masthead framing a cool archival chalk reading ground
- Self-hosted `Source Serif 4` headings paired with `Source Sans 3` reading prose and tabular `JetBrains Mono` metrics
- Split two-column interactive shortlist on desktop (`62rem+`) with sticky live profile summary
- Authored `1.75px` stroke SVG icons replacing all raw Unicode emojis
- Full-border semantic containers (Emerald, Amber, Crimson) with zero one-sided border bars and zero eyebrows above headings

## Colors

A restrained botanical-pine and archival-paper palette anchored by a high-contrast forest masthead, with hue-matched nocturnal surfaces in dark mode.

### Primary
- **Primary Pine** (`#165E4B` light / `#4CC39B` dark): Primary buttons, selected filter/form chips, active chapter outlines, caret accent, and trust badges.
- **Primary Pine Hover** (`#10493A` light / `#66D1AD` dark): Fine-pointer hover state on primary controls.
- **Primary Pine Soft** (`#E4F0EC` light / `#153028` dark): Text selection highlight, active chip/note fills, New badge background, and Pagefind search `<mark>` highlight.
- **Forest Masthead** (`#16322B` light / `#0A1713` dark): Persistent primary navigation bar and synchronized browser `theme-color` surface.

### Secondary
- **Emerald Best Fit** (`#0F6B48` text / `#E9F5EF` tint / `#B7DEC9` border; dark `#4DD197` / `#122920` / `#23523F`): Safe "Best fit", FDA/EMA "Approved", and "What helps" panels.
- **Amber Careful** (`#944F00` text / `#FDF4E6` tint / `#EBCFA4` border; dark `#F2B449` / `#2B2110` / `#59421D`): Caution banners, mid-range safety bars, "In trials"/"Experimental", and "Careful" groups.
- **Crimson Avoid** (`#B42318` text / `#FCECEB` tint / `#EAB9B5` border; dark `#FF857D` / `#2D1616` / `#5C2A29`): "Avoid" verdicts, serious side-effect tags, low safety bars, and "Not approved" states.

### Neutral
- **Archival Chalk** (`#F5F6F4` light / `#0F1412` dark): Primary page background and quiet nested summary surfaces.
- **Paper White** (`#FFFFFF` light / `#161E1B` dark): Reading panels, method cards, search inputs, and Verdict Ledger bodies.
- **Linen Band** (`#EBEFEA` light / `#1E2824` dark): Secondary stage navigation sub-bar, neutral pill tags, and integrated reason bands.
- **Spruce Ink** (`#131D1A` light / `#ECF2EE` dark): Headings, card titles, primary form labels, and disclaimers.
- **Slate Muted** (`#475952` light / `#A4B5AE` dark): Descriptions, metadata, citations, and secondary button copy.
- **Hairline Border** (`#D4DDD8` light / `#2A3731` dark): Structural borders (`1px solid`) around panels, inputs, cards, and chips.
- **Forest Masthead Muted** (`#B7C9C2` light / `#94ACA3` dark): Hue-tinted secondary navigation links inside the forest-slate masthead.

### Named Rules
**The Full-Border Semantic Rule.** Semantic fit and caution panels always use an unbroken `1px solid` semantic border with a tinted header band—never a `3px` or `4px` one-sided left or top bar on a rounded card.

**The Hue-Matched Secondary Rule.** Muted text and hairlines inside dark masthead or tinted verdict panels always inherit the green-slate or semantic hue rather than neutral gray.

## Typography

**Display Font:** `Source Serif 4` (weights 500, 600, 700, self-hosted WOFF2) with Georgia serif fallback
**Body Font:** `Source Sans 3` (weights 400, 500, 600, 700, self-hosted WOFF2) with system sans fallback
**Label/Mono Font:** `JetBrains Mono` (weights 500, 600, self-hosted WOFF2) for strictly tabular clinical numbers

**Character:** Editorial serif display authority paired with a calm humanist sans reading column (`65–68ch`) and crisp monospaced data figures that never jitter when counts or BMI update live.

### Hierarchy
- **Display** (`700`, `clamp(1.95rem, 4.2vw, 2.75rem)`, `1.18`, `-0.02em`, `text-wrap: balance`): Primary page `<h1>` opening directly without an eyebrow above it.
- **Headline** (`600`, `clamp(1.38rem, 2.8vw, 1.75rem)`, `1.18`, `-0.02em`): Major page sections (`Personal shortlist`, `New & Emerging`, `Best for`).
- **Title** (`600`, `1.15rem`, `1.24`, `-0.02em`): Method card headings, step legends, and summary headers.
- **Body** (`400`, `1.03125rem` / `16.5px`, `1.65`): Prose summaries, medical cautions, and reading columns capped at `68ch`.
- **Tabular Data** (`600`, `0.79rem–1.3rem`, `font-variant-numeric: tabular-nums`): Average weight-loss percentages, USD prices, BMI, safety fractions (`3/5`), dates, and verdict counts.

### Named Rules
**The Zero-Eyebrow Rule.** Page headings (`<h1>`) and method titles lead cleanly on line one; category and status metadata follow below or inline as supporting context.

**The Strict Tabular Metric Rule.** Use `JetBrains Mono` (`tabular-nums`) only on numbers, prices, dates, and counters—never for narrative sentences or UI buttons.

## Layout

Content sits within a centered `70rem` maximum container with horizontal safe-area padding (`clamp(1rem, 3vw, 1.5rem)`) and generous vertical breathing room (`3.25rem` between homepage bands). Reading-only pages and long-form monographs constrain prose lines to `46rem`–`54rem` (`68ch`).

On desktop viewports (`>= 62rem`), the Personal Guide splits cleanly (`1.2fr` 4-step form on the left, `0.8fr` sticky live summary and CTA column on the right with `top: 6.75rem` offset clearing the sticky masthead). Below `62rem`, it stacks cleanly in single-column order and scrolls results into view upon submission. Method grids adapt from 1 column on phones to 2–3 columns (`minmax(19rem, 1fr)` / `3fr` at `60rem`).

## Elevation & Depth

Surfaces establish hierarchy primarily through subtle value contrast (`#F5F6F4` ground vs `#FFFFFF` panels vs `#EBEFEA` bands) and `1px solid` hairline borders rather than heavy drop shadows. Shadows stay minimal and ambient, activating gently on fine-pointer desktop card hover (`@media (hover: hover) and (pointer: fine)`).

### Shadow Vocabulary
- **Subtle Resting Lift** (`box-shadow: 0 1px 2px rgb(15 28 23 / 0.05)`): Applied sparingly to top-level guide shell, cards, and primary CTA buttons.
- **Fine-Pointer Hover Lift** (`box-shadow: 0 2px 6px rgb(15 28 23 / 0.05), 0 10px 26px rgb(15 28 23 / 0.06)`): Triggered strictly inside `@media (hover: hover) and (pointer: fine)` on interactive cards.

### Named Rules
**The No-Nested-Cards Rule.** When attaching condition reasons beneath a method card (`FitGroups.astro`), merge card and reason band inside one unified outer border divided by a subtle horizontal hairline instead of stacking two boxed cards.

## Shapes

Architectural print-inspired geometry favors crisp, compact corner radii (`10px` panels/cards, `7px` inputs/tool buttons, `999px` interactive filter pills and badges) and unbroken `1px` borders. Interactive affordances communicate tactile responsiveness through `120ms cubic-bezier(0.23, 1, 0.32, 1)` `:active { transform: scale(0.97) }` press feedback (`scale(0.99)` on full cards).

## Components

### Buttons
- **Shape:** Compact rounded rectangle (`7px` radius) for primary/reset actions inside panels; `999px` pill for toolbar reset buttons.
- **Primary:** Solid `#165E4B` (`--accent`) fill, `#FFFFFF` (`--accent-text`) label, `0.72rem 1.25rem` padding, `700` weight, inline trailing arrow SVG.
- **Hover / Focus / Active:** Hover shifts to `#10493A` only on `@media (hover: hover) and (pointer: fine)`; `:active` scales to `0.97` (`120ms`); `:focus-visible` shows a `2.5px` crisp `#165E4B` outline with `2px` offset.
- **Secondary:** `#FFFFFF` fill, `1px solid #D4DDD8` border, `#475952` text, `0.72rem 1rem` padding.

### Chips
- **Style:** Pill radius (`999px`), `1px solid #D4DDD8` hairline, `#F5F6F4` resting background, `0.4rem 0.85rem` padding, `2.35rem` minimum touch target height, `user-select: none` + `touch-action: manipulation`.
- **State:** Checked state switches immediately to solid `#165E4B` background with white text and reveals an inline `13px` SVG checkmark; `:active` applies `scale(0.97)`.

### Cards / Containers
- **Corner Style:** Architectural `10px` radius.
- **Background:** `#FFFFFF` light / `#161E1B` dark with `1px solid` border (`#D4DDD8` light / `#2A3731` dark).
- **Shadow Strategy:** Minimal `--shadow-sm` at rest, elevating to `--shadow` with `--accent` border highlight on fine-pointer hover.
- **Internal Structure:** Card title leads on top, metadata/approval pills directly below, summary prose, and a subtle hairline footer housing compact tabular `StatStrip` metrics and 5-segment horizontal safety bars.

### Inputs / Fields
- **Style:** `7px` radius, `1px solid #D4DDD8` stroke, `#F5F6F4` resting fill (or `#FFFFFF` for Pagefind search), minimum `16px` (`max(1rem, 16px)`) font size to prevent iOS Safari focus zoom, `#165E4B` cursor caret.
- **Focus:** `2.5px` `--accent` outline with `2px` offset.

### Navigation
- **Two-Zone Masthead:** Top forest-slate bar (`#16322B` / `#0A1713`) with brand emblem + 5 primary links (`Guide`, `Methods`, `New & Emerging`, `Conditions`, `News`) + right-side `Search` & `Dark/Light` SVG toggle. Beneath it sits a quiet `#EBEFEA` stage sub-bar (`Stages: Women · Men · Kids & teens · Conditions`) with `overscroll-behavior-x: contain` and `env(safe-area-inset-*)` support.

### Verdict Ledger
- **Semantic Group Panels:** Four distinct verdict containers (`Best fit`, `Careful`, `Avoid`, `Over budget`) with full `1px` semantic borders, soft semantic header bands containing an authored SVG icon and tabular count badge, and hairline-divided method rows inside.
- **Choreography:** Groups reveal with a shrinking non-uniform stagger (`0ms`, `45ms`, `80ms`, `105ms`) over `220ms cubic-bezier(0.23, 1, 0.32, 1)` (`6px` vertical settle), collapsing to a quiet opacity fade under `prefers-reduced-motion: reduce`.

## Do's and Don'ts

### Do:
- **Do** self-host every font asset locally in `public/fonts/` and serve all styles and evaluation logic with zero third-party requests.
- **Do** wrap every `:hover` style inside `@media (hover: hover) and (pointer: fine)` so touch devices never experience sticky hover highlights.
- **Do** enforce `font-size: max(1rem, 16px)` on inputs, selects, and search fields alongside `-webkit-tap-highlight-color: transparent` and `touch-action: manipulation` on controls.
- **Do** render UI icons with consistent `1.75px`-stroke inline SVG paths (`Icon.astro`) and format comparison data with `tabular-nums`.

### Don't:
- **Don't** add eyebrows/kickers above `<h1>` or method card headings.
- **Don't** use one-sided `border-left` or `border-top` accent bars on rounded containers or nest cards inside cards.
- **Don't** write `transition: all` on any interactive element or use raw Unicode symbols/emojis (`✓`, `⚠`, `👍`, `☾`) for UI icons.
- **Don't** expose cookies, analytics, drug dosing instructions, or third-party font CDNs anywhere in built HTML/CSS.
