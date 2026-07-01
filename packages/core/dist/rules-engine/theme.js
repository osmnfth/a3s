"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolveTheme = resolveTheme;
const SEMANTIC_ROLES = ['background', 'textPrimary', 'textSecondary', 'warning', 'navigationIndicator'];
/**
 * The only place a literal default color value is allowed to originate from
 * is config/color-roles.json. Code only ever references semantic role keys;
 * callers may inject their own ThemeTokens to override this default theme.
 */
function resolveTheme(colorRoles, override) {
    const theme = {};
    for (const role of SEMANTIC_ROLES) {
        const value = override?.[role] ?? colorRoles.defaultTheme[role];
        if (!value) {
            throw new Error(`No color value resolved for semantic role "${role}".`);
        }
        theme[role] = value;
    }
    return theme;
}
//# sourceMappingURL=theme.js.map