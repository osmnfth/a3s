import type { AccessibilityRules } from '../types';
/** WCAG 2.1 relative luminance for a single sRGB color. */
export declare function relativeLuminance(hex: string): number;
/** WCAG 2.1 contrast ratio between two sRGB colors, always >= 1. */
export declare function contrastRatio(foregroundHex: string, backgroundHex: string): number;
export declare function checkContrastAA(ratio: number, fontSizePt: number, rules: AccessibilityRules): {
    pass: boolean;
    required: number;
};
//# sourceMappingURL=contrast.d.ts.map