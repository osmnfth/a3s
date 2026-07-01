"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.normalizeLanguage = normalizeLanguage;
exports.checkLabelLength = checkLabelLength;
exports.checkAmbiguousAbbreviations = checkAmbiguousAbbreviations;
function normalizeLanguage(language, rules) {
    const key = language.trim().toLowerCase();
    return rules.languageNormalization[key] ?? key;
}
function checkLabelLength(label, rules) {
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
function checkAmbiguousAbbreviations(label, rules) {
    const pattern = new RegExp(rules.abbreviations.ambiguousPattern, 'g');
    const approved = new Set(rules.abbreviations.approved.map((a) => a.toUpperCase()));
    const issues = [];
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
//# sourceMappingURL=accessibility-check.js.map