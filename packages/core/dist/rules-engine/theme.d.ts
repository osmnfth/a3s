import type { ColorRolesConfig, ThemeTokens } from '../types';
/**
 * The only place a literal default color value is allowed to originate from
 * is config/color-roles.json. Code only ever references semantic role keys;
 * callers may inject their own ThemeTokens to override this default theme.
 */
export declare function resolveTheme(colorRoles: ColorRolesConfig, override?: Partial<ThemeTokens>): ThemeTokens;
//# sourceMappingURL=theme.d.ts.map