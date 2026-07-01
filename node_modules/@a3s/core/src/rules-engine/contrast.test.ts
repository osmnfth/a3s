import { describe, it, expect } from 'vitest';
import { contrastRatio, relativeLuminance, checkContrastAA } from './contrast';
import type { AccessibilityRules } from '../types';

const rules: AccessibilityRules = {
  label: { maxLength: 40 },
  abbreviations: { approved: [], ambiguousPattern: '' },
  contrast: { minRatioNormalText: 4.5, minRatioLargeText: 3.0, largeTextMinPt: 24 },
  languageNormalization: {}
};

describe('relativeLuminance', () => {
  it('returns 1 for white (#FFFFFF)', () => {
    expect(relativeLuminance('#FFFFFF')).toBeCloseTo(1, 4);
  });

  it('returns 0 for black (#000000)', () => {
    expect(relativeLuminance('#000000')).toBeCloseTo(0, 4);
  });
});

describe('contrastRatio', () => {
  it('black on white gives 21:1', () => {
    expect(contrastRatio('#000000', '#FFFFFF')).toBeCloseTo(21, 1);
  });

  it('is symmetric (fg/bg order should not change ratio)', () => {
    expect(contrastRatio('#333333', '#FFFFFF')).toBeCloseTo(contrastRatio('#FFFFFF', '#333333'), 4);
  });

  it('same color gives ratio 1', () => {
    expect(contrastRatio('#808080', '#808080')).toBeCloseTo(1, 2);
  });
});

describe('checkContrastAA', () => {
  it('passes 21:1 for normal text', () => {
    expect(checkContrastAA(21, 16, rules).pass).toBe(true);
  });

  it('fails 3:1 for normal text (requires 4.5)', () => {
    expect(checkContrastAA(3, 16, rules).pass).toBe(false);
  });

  it('passes 3.1:1 for large text (requires 3.0)', () => {
    expect(checkContrastAA(3.1, 24, rules).pass).toBe(true);
  });

  it('fails 2.9:1 for large text', () => {
    expect(checkContrastAA(2.9, 24, rules).pass).toBe(false);
  });
});
