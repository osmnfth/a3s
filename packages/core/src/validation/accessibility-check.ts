import type { AccessibilityRules, ValidationIssue } from '../types';

export function normalizeLanguage(language: string, rules: AccessibilityRules): string {
  const key = language.trim().toLowerCase();
  return rules.languageNormalization[key] ?? key;
}

export function checkLabelLength(label: string, rules: AccessibilityRules): ValidationIssue[] {
  if (label.length > rules.label.maxLength) {
    return [
      {
        code: 'LABEL_TOO_LONG',
        message: `Label exceeds the maximum of ${rules.label.maxLength} characters (got ${label.length}).`,
        path: 'label',
        severity: 'error'
      }
    ];
  }
  return [];
}

export function checkAmbiguousAbbreviations(label: string, rules: AccessibilityRules): ValidationIssue[] {
  const pattern = new RegExp(rules.abbreviations.ambiguousPattern, 'g');
  const approved = new Set(rules.abbreviations.approved.map((a) => a.toUpperCase()));
  const issues: ValidationIssue[] = [];
  const matches = label.match(pattern) ?? [];
  for (const match of matches) {
    if (!approved.has(match.toUpperCase())) {
      issues.push({
        code: 'AMBIGUOUS_ABBREVIATION',
        message: `"${match}" is not an approved abbreviation and may be ambiguous to readers.`,
        path: 'label',
        severity: 'warning'
      });
    }
  }
  return issues;
}
