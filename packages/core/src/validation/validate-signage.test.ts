import { describe, it, expect } from 'vitest';
import { validateSignage } from './validate-signage';
import type { AccessibilityRules } from '../types';

const rules: AccessibilityRules = {
  label: { maxLength: 40 },
  abbreviations: { approved: ['WC'], ambiguousPattern: '\\b[A-Z]{2,5}\\b' },
  contrast: { minRatioNormalText: 4.5, minRatioLargeText: 3.0, largeTextMinPt: 24 },
  languageNormalization: { el: 'el', gr: 'el', en: 'en' }
};

const validInput = {
  id: 'office-001',
  type: 'room_sign',
  label: 'Γραφείο Πρύτανη',
  language: 'el',
  braille: true,
  location: { building: 'A', floor: 2 },
  style: { importance: 'high' }
};

describe('validateSignage', () => {
  it('accepts the spec example payload', () => {
    const result = validateSignage(validInput, rules);
    expect(result.value).not.toBeNull();
    expect(result.value?.validation.passed).toBe(true);
    expect(result.issues).toHaveLength(0);
  });

  it('rejects a label exceeding 40 characters', () => {
    const input = { ...validInput, label: 'Α'.repeat(41) };
    const result = validateSignage(input, rules);
    expect(result.value?.validation.passed).toBe(false);
    expect(result.issues.some((i) => i.code === 'LABEL_TOO_LONG')).toBe(true);
  });

  it('normalizes language code via rules (gr -> el)', () => {
    const input = { ...validInput, language: 'gr' };
    const result = validateSignage(input, rules);
    expect(result.value?.normalizedLanguage).toBe('el');
  });

  it('returns null value and schema issues for completely invalid input', () => {
    const result = validateSignage({ id: 123, type: 'unknown' }, rules);
    expect(result.value).toBeNull();
    expect(result.issues.length).toBeGreaterThan(0);
    expect(result.issues[0].code).toBe('SCHEMA_INVALID');
  });

  it('flags ambiguous abbreviations not in the approved list', () => {
    const input = { ...validInput, label: 'DEPT Meeting Room' };
    const result = validateSignage(input, rules);
    const ambig = result.issues.filter((i) => i.code === 'AMBIGUOUS_ABBREVIATION');
    expect(ambig.length).toBeGreaterThan(0);
  });

  it('does NOT flag WC as ambiguous (it is in the approved list)', () => {
    const input = { ...validInput, label: 'WC Toilets' };
    const result = validateSignage(input, rules);
    const ambig = result.issues.filter((i) => i.code === 'AMBIGUOUS_ABBREVIATION');
    expect(ambig).toHaveLength(0);
  });
});
