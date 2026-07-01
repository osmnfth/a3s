import type { TypographyPlan, TypographyRules, ValidatedSignage } from '@a3s/core';
/**
 * Resolves the TypographyPlan for a *secondary* text role (secondary label,
 * destination row) on a sign whose primary role plan was already resolved
 * upstream by the pipeline. Reuses core's resolver so the distance/importance
 * weighting logic is never duplicated.
 */
export declare function resolveSecondaryTypography(signage: ValidatedSignage, rules: TypographyRules): TypographyPlan;
//# sourceMappingURL=resolveSlotTypography.d.ts.map