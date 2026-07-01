import { DEFAULT_VIEWING_DISTANCE_METERS_BY_TYPE, resolveTypographyPlan } from '@a3s/core';
import type { TypographyPlan, TypographyRules, ValidatedSignage } from '@a3s/core';

/**
 * Resolves the TypographyPlan for a *secondary* text role (secondary label,
 * destination row) on a sign whose primary role plan was already resolved
 * upstream by the pipeline. Reuses core's resolver so the distance/importance
 * weighting logic is never duplicated.
 */
export function resolveSecondaryTypography(signage: ValidatedSignage, rules: TypographyRules): TypographyPlan {
  const distanceMeters = signage.viewingDistanceMeters ?? DEFAULT_VIEWING_DISTANCE_METERS_BY_TYPE[signage.type];
  const importance = signage.style?.importance ?? 'medium';
  return resolveTypographyPlan({ distanceMeters, importance, signType: signage.type, role: 'secondary' }, rules);
}
