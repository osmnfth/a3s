import type { AccessibilityRules, ValidationIssue } from '../types';
export declare function normalizeLanguage(language: string, rules: AccessibilityRules): string;
export declare function checkLabelLength(label: string, rules: AccessibilityRules): ValidationIssue[];
export declare function checkAmbiguousAbbreviations(label: string, rules: AccessibilityRules): ValidationIssue[];
//# sourceMappingURL=accessibility-check.d.ts.map