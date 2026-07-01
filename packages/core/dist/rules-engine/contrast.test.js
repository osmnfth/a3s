"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const contrast_1 = require("./contrast");
const rules = {
    label: { maxLength: 40 },
    abbreviations: { approved: [], ambiguousPattern: '' },
    contrast: { minRatioNormalText: 4.5, minRatioLargeText: 3.0, largeTextMinPt: 24 },
    languageNormalization: {}
};
(0, vitest_1.describe)('relativeLuminance', () => {
    (0, vitest_1.it)('returns 1 for white (#FFFFFF)', () => {
        (0, vitest_1.expect)((0, contrast_1.relativeLuminance)('#FFFFFF')).toBeCloseTo(1, 4);
    });
    (0, vitest_1.it)('returns 0 for black (#000000)', () => {
        (0, vitest_1.expect)((0, contrast_1.relativeLuminance)('#000000')).toBeCloseTo(0, 4);
    });
});
(0, vitest_1.describe)('contrastRatio', () => {
    (0, vitest_1.it)('black on white gives 21:1', () => {
        (0, vitest_1.expect)((0, contrast_1.contrastRatio)('#000000', '#FFFFFF')).toBeCloseTo(21, 1);
    });
    (0, vitest_1.it)('is symmetric (fg/bg order should not change ratio)', () => {
        (0, vitest_1.expect)((0, contrast_1.contrastRatio)('#333333', '#FFFFFF')).toBeCloseTo((0, contrast_1.contrastRatio)('#FFFFFF', '#333333'), 4);
    });
    (0, vitest_1.it)('same color gives ratio 1', () => {
        (0, vitest_1.expect)((0, contrast_1.contrastRatio)('#808080', '#808080')).toBeCloseTo(1, 2);
    });
});
(0, vitest_1.describe)('checkContrastAA', () => {
    (0, vitest_1.it)('passes 21:1 for normal text', () => {
        (0, vitest_1.expect)((0, contrast_1.checkContrastAA)(21, 16, rules).pass).toBe(true);
    });
    (0, vitest_1.it)('fails 3:1 for normal text (requires 4.5)', () => {
        (0, vitest_1.expect)((0, contrast_1.checkContrastAA)(3, 16, rules).pass).toBe(false);
    });
    (0, vitest_1.it)('passes 3.1:1 for large text (requires 3.0)', () => {
        (0, vitest_1.expect)((0, contrast_1.checkContrastAA)(3.1, 24, rules).pass).toBe(true);
    });
    (0, vitest_1.it)('fails 2.9:1 for large text', () => {
        (0, vitest_1.expect)((0, contrast_1.checkContrastAA)(2.9, 24, rules).pass).toBe(false);
    });
});
//# sourceMappingURL=contrast.test.js.map