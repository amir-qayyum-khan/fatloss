import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');

function readRel(relPath: string): string {
  return readFileSync(path.join(root, relPath), 'utf8');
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
