import type { AccessibilityRules } from '../types';
import type { ValidatedSignage, ValidationIssue } from '../types';
export interface ValidationResult {
    value: ValidatedSignage | null;
    issues: ValidationIssue[];
}
export declare function validateSignage(input: unknown, accessibilityRules: AccessibilityRules): ValidationResult;
//# sourceMappingURL=validate-signage.d.ts.map