"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateSignage = validateSignage;
const schema_1 = require("./schema");
const sanitize_1 = require("./sanitize");
const accessibility_check_1 = require("./accessibility-check");
function validateSignage(input, accessibilityRules) {
    const parsed = schema_1.signageInputSchema.safeParse(input);
    if (!parsed.success) {
        const issues = parsed.error.issues.map((issue) => ({
            code: 'SCHEMA_INVALID',
            message: issue.message,
            path: issue.path.join('.'),
            severity: 'error'
        }));
        return { value: null, issues };
    }
    const signage = parsed.data;
    const normalizedLabel = (0, sanitize_1.sanitizeLabel)(signage.label);
    const normalizedLanguage = (0, accessibility_check_1.normalizeLanguage)(signage.language, accessibilityRules);
    const issues = [
        ...(0, accessibility_check_1.checkLabelLength)(normalizedLabel, accessibilityRules),
        ...(0, accessibility_check_1.checkAmbiguousAbbreviations)(normalizedLabel, accessibilityRules)
    ];
    const passed = issues.every((issue) => issue.severity !== 'error');
    const validated = {
        ...signage,
        normalizedLabel,
        normalizedLanguage,
        validation: { passed, issues }
    };
    return { value: validated, issues };
}
//# sourceMappingURL=validate-signage.js.map