"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const validate_signage_1 = require("./validate-signage");
const rules = {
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
(0, vitest_1.describe)('validateSignage', () => {
    (0, vitest_1.it)('accepts the spec example payload', () => {
        const result = (0, validate_signage_1.validateSignage)(validInput, rules);
        (0, vitest_1.expect)(result.value).not.toBeNull();
        (0, vitest_1.expect)(result.value?.validation.passed).toBe(true);
        (0, vitest_1.expect)(result.issues).toHaveLength(0);
    });
    (0, vitest_1.it)('rejects a label exceeding 40 characters', () => {
        const input = { ...validInput, label: 'Α'.repeat(41) };
        const result = (0, validate_signage_1.validateSignage)(input, rules);
        (0, vitest_1.expect)(result.value?.validation.passed).toBe(false);
        (0, vitest_1.expect)(result.issues.some((i) => i.code === 'LABEL_TOO_LONG')).toBe(true);
    });
    (0, vitest_1.it)('normalizes language code via rules (gr -> el)', () => {
        const input = { ...validInput, language: 'gr' };
        const result = (0, validate_signage_1.validateSignage)(input, rules);
        (0, vitest_1.expect)(result.value?.normalizedLanguage).toBe('el');
    });
    (0, vitest_1.it)('returns null value and schema issues for completely invalid input', () => {
        const result = (0, validate_signage_1.validateSignage)({ id: 123, type: 'unknown' }, rules);
        (0, vitest_1.expect)(result.value).toBeNull();
        (0, vitest_1.expect)(result.issues.length).toBeGreaterThan(0);
        (0, vitest_1.expect)(result.issues[0].code).toBe('SCHEMA_INVALID');
    });
    (0, vitest_1.it)('flags ambiguous abbreviations not in the approved list', () => {
        const input = { ...validInput, label: 'DEPT Meeting Room' };
        const result = (0, validate_signage_1.validateSignage)(input, rules);
        const ambig = result.issues.filter((i) => i.code === 'AMBIGUOUS_ABBREVIATION');
        (0, vitest_1.expect)(ambig.length).toBeGreaterThan(0);
    });
    (0, vitest_1.it)('does NOT flag WC as ambiguous (it is in the approved list)', () => {
        const input = { ...validInput, label: 'WC Toilets' };
        const result = (0, validate_signage_1.validateSignage)(input, rules);
        const ambig = result.issues.filter((i) => i.code === 'AMBIGUOUS_ABBREVIATION');
        (0, vitest_1.expect)(ambig).toHaveLength(0);
    });
});
//# sourceMappingURL=validate-signage.test.js.map