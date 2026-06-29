import type { ColorRolesConfig, SemanticRole, ThemeTokens } from '../types';

const SEMANTIC_ROLES: SemanticRole[] = ['background', 'textPrimary', 'textSecondary', 'warning', 'navigationIndicator'];

/**
 * The only place a literal default color value is allowed to originate from
 * is config/color-roles.json. Code only ever references semantic role keys;
 * callers may inject their own ThemeTokens to override this default theme.
 */
export function resolveTheme(colorRoles: ColorRolesConfig, override?: Partial<ThemeTokens>): ThemeTokens {
  const theme = {} as ThemeTokens;
  for (const role of SEMANTIC_ROLES) {
    const value = override?.[role] ?? colorRoles.defaultTheme[role];
    if (!value) {
      throw new Error(`No color value resolved for semantic role "${role}".`);
    }
    theme[role] = value;
  }
  return theme;
}
