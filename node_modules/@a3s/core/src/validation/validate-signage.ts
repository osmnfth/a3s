import type { AccessibilityRules } from '../types';
import type { SignageInput, ValidatedSignage, ValidationIssue } from '../types';
import { signageInputSchema } from './schema';
import { sanitizeLabel } from './sanitize';
import { checkAmbiguousAbbreviations, checkLabelLength, normalizeLanguage } from './accessibility-check';

export interface ValidationResult {
  value: ValidatedSignage | null;
  issues: ValidationIssue[];
}

export function validateSignage(input: unknown, accessibilityRules: AccessibilityRules): ValidationResult {
  const parsed = signageInputSchema.safeParse(input);
  if (!parsed.success) {
    const issues: ValidationIssue[] = parsed.error.issues.map((issue) => ({
      code: 'SCHEMA_INVALID',
      message: issue.message,
      path: issue.path.join('.'),
      severity: 'error' as const
    }));
    return { value: null, issues };
  }

  const signage = parsed.data as SignageInput;
  const normalizedLabel = sanitizeLabel(signage.label);
  const normalizedLanguage = normalizeLanguage(signage.language, accessibilityRules);

  const issues: ValidationIssue[] = [
    ...checkLabelLength(normalizedLabel, accessibilityRules),
    ...checkAmbiguousAbbreviations(normalizedLabel, accessibilityRules)
  ];

  const passed = issues.every((issue) => issue.severity !== 'error');

  const validated: ValidatedSignage = {
    ...signage,
    normalizedLabel,
    normalizedLanguage,
    validation: { passed, issues }
  };

  return { value: validated, issues };
}
