import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');

function readRel(relPath: string): string {
  return readFileSync(path.join(root, relPath), 'utf8');
}

function collectAstroFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...collectAstroFiles(full));
    else if (entry.name.endsWith('.astro')) out.push(full);
  }
  return out;
}

describe('Design System: Self-hosted fonts & Nordic tokens', () => {
  it('declares local Source Serif 4, Source Sans 3, and JetBrains Mono fonts with zero remote URLs', () => {
    const fontsCssPath = path.join(root, 'src/styles/fonts.css');
    expect(existsSync(fontsCssPath)).toBe(true);

    const fontsCss = readRel('src/styles/fonts.css');
    expect(fontsCss).toContain('Source Serif 4');
    expect(fontsCss).toContain('Source Sans 3');
    expect(fontsCss).toContain('JetBrains Mono');
    expect(fontsCss).not.toMatch(/https?:\/\//i);

    const urlMatches = [...fontsCss.matchAll(/url\(['"]?(\/fonts\/[^'")]+)['"]?\)/g)];
    expect(urlMatches.length).toBeGreaterThanOrEqual(3);
    for (const match of urlMatches) {
      const assetPath = path.join(root, 'public', match[1]);
      expect(existsSync(assetPath), `Missing font asset: ${assetPath}`).toBe(true);
    }
  });

  it('defines Nordic Clinical Almanac tokens, custom easing, and mobile-native baseline without transition: all', () => {
    const tokensCss = readRel('src/styles/tokens.css');
    expect(tokensCss.toLowerCase()).toContain('--masthead-bg: #16322b');
    expect(tokensCss).toContain('--ease-out: cubic-bezier(0.23, 1, 0.32, 1)');
    expect(tokensCss).toContain('-webkit-tap-highlight-color: transparent');
    expect(tokensCss).toContain('::selection');
    expect(tokensCss).toContain('caret-color');
    expect(tokensCss).not.toMatch(/transition\s*:\s*all\b/i);
  });
});

describe('Design System: Authored SVG Icons & Nordic Shell', () => {
  it('provides all 15 single-weight SVG icon variants in Icon.astro', () => {
    const iconPath = path.join(root, 'src/components/Icon.astro');
    expect(existsSync(iconPath)).toBe(true);

    const iconSrc = readRel('src/components/Icon.astro');
    expect(iconSrc).toContain('stroke-width="1.75"');
    const names = [
      'check', 'alert', 'x', 'dot', 'sun', 'moon', 'search',
      'arrow-right', 'arrow-left', 'arrow-up-right',
      'thumbs-up', 'thumbs-down', 'sliders', 'lock', 'chevron-down',
    ];
    for (const name of names) {
      expect(iconSrc, `Icon.astro missing ${name}`).toContain(`'${name}'`);
    }
  });

  it('uses Nordic masthead, viewport-fit=cover, dual theme-color meta tags, and SVG icons in Base.astro', () => {
    const baseSrc = readRel('src/layouts/Base.astro');
    expect(baseSrc).toContain("import '../styles/fonts.css'");
    expect(baseSrc).toContain('viewport-fit=cover');
    expect(baseSrc).toContain('name="theme-color"');
    expect(baseSrc).toContain('#16322B');
    expect(baseSrc).toContain('#0A1713');
    expect(baseSrc).not.toMatch(/fonts\.googleapis\.com|fonts\.gstatic\.com/i);
    expect(baseSrc).not.toMatch(/[◐☀☾✓]/);
    expect(baseSrc).not.toMatch(/transition\s*:\s*all\b/i);
  });
});

describe('Design System: Split Personal Guide & Homepage', () => {
  it('removes eyebrow and one-sided borders from index.astro while gating hovers', () => {
    const indexSrc = readRel('src/pages/index.astro');
    expect(indexSrc).not.toContain('class="eyebrow"');
    expect(indexSrc).not.toMatch(/border-left\s*:/i);
    expect(indexSrc).not.toMatch(/transition\s*:\s*all\b/i);
    expect(indexSrc).toContain('@media (hover: hover) and (pointer: fine)');
    expect(indexSrc).toContain('scale(0.97)');
  });

  it('implements split live summary, full-border verdict ledger, tactile chips, and reduced-motion reveal in GuideForm.astro', () => {
    const guideSrc = readRel('src/components/GuideForm.astro');
    expect(guideSrc).toContain('id="guide-summary"');
    expect(guideSrc).not.toMatch(/border-left\s*:/i);
    expect(guideSrc).not.toMatch(/transition\s*:\s*all\b/i);
    expect(guideSrc).toContain('@media (hover: hover) and (pointer: fine)');
    expect(guideSrc).toContain('scale(0.97)');
    expect(guideSrc).toContain('@media (prefers-reduced-motion: reduce)');
    expect(guideSrc).not.toMatch(/[✓⚠✕•→]/);
  });
});

describe('Design System: Shared Components', () => {
  it('enforces craft-floor and SVG icon rules across all src/components/*.astro files', () => {
    const compDir = path.join(root, 'src/components');
    const files = readdirSync(compDir).filter((f) => f.endsWith('.astro'));
    expect(files.length).toBeGreaterThanOrEqual(9);

    for (const file of files) {
      const src = readRel(`src/components/${file}`);
      expect(src, `${file} has one-sided border-left`).not.toMatch(/border-left\s*:\s*[34]px/i);
      expect(src, `${file} uses transition: all`).not.toMatch(/transition\s*:\s*all\b/i);
      expect(src, `${file} uses raw Unicode UI glyph`).not.toMatch(/[✓⚠✕👍👎↗]/);
    }

    expect(readRel('src/components/MethodCard.astro')).toContain('@media (hover: hover) and (pointer: fine)');
    expect(readRel('src/components/NewsList.astro')).toContain('@media (hover: hover) and (pointer: fine)');
    expect(readRel('src/components/FitGroups.astro')).not.toContain('class="why"');
  });
});

describe('Design System: All Pages', () => {
  it('enforces craft-floor, SVG icons, and touch-safe interactions across all src/pages/**/*.astro files', () => {
    const pagesDir = path.join(root, 'src/pages');
    const files = collectAstroFiles(pagesDir);
    expect(files.length).toBeGreaterThanOrEqual(11);

    for (const absPath of files) {
      const rel = path.relative(root, absPath);
      const src = readFileSync(absPath, 'utf8');
      expect(src, `${rel} uses .eyebrow`).not.toContain('class="eyebrow"');
      expect(src, `${rel} uses one-sided border-left`).not.toMatch(/border-left\s*:\s*[34]px/i);
      expect(src, `${rel} uses one-sided border-top`).not.toMatch(/border-top\s*:\s*[34]px/i);
      expect(src, `${rel} uses raw Unicode UI glyph`).not.toMatch(/[✓⚠✕👍👎↗←→]/);
      expect(src, `${rel} uses transition: all`).not.toMatch(/transition\s*:\s*all\b/i);
    }

    expect(readRel('src/pages/methods/index.astro')).toContain('var(--font-sans)');
    expect(readRel('src/pages/methods/index.astro')).toContain('@media (hover: hover) and (pointer: fine)');
    expect(readRel('src/pages/conditions/index.astro')).toContain('@media (hover: hover) and (pointer: fine)');
    expect(readRel('src/pages/terms.astro')).toContain('class="prose"');
    expect(readRel('src/pages/privacy.astro')).toContain('class="prose"');
  });
});

describe('Design System: Built dist/ Zero Third-Party Font Leak', () => {
  it.runIf(existsSync(path.join(root, 'dist/index.html')))('bundles WOFF2 fonts locally in dist/fonts/ with zero Google Fonts links in HTML/CSS', () => {
    const distDir = path.join(root, 'dist');
    expect(existsSync(path.join(distDir, 'index.html'))).toBe(true);

    const fontsDist = path.join(distDir, 'fonts');
    expect(existsSync(fontsDist)).toBe(true);
    const woff2Files = readdirSync(fontsDist).filter((f) => f.endsWith('.woff2'));
    expect(woff2Files.length).toBeGreaterThanOrEqual(6);

    const html = readRel('dist/index.html');
    expect(html).not.toMatch(/fonts\.googleapis\.com|fonts\.gstatic\.com/i);

    const astroCssDir = path.join(distDir, '_astro');
    if (existsSync(astroCssDir)) {
      for (const file of readdirSync(astroCssDir).filter((f) => f.endsWith('.css'))) {
        const css = readRel(`dist/_astro/${file}`);
        expect(css, `${file} references external font CDN`).not.toMatch(/fonts\.googleapis\.com|fonts\.gstatic\.com/i);
      }
    }
  });
});
