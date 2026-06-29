import type { Importance, SignType, TypographyPlan, TypographyRules } from '../types';

export interface TypographyResolutionArgs {
  distanceMeters: number;
  importance: Importance;
  signType: SignType;
  role?: 'primary' | 'secondary';
}

export function resolveViewingDistanceBand(distanceMeters: number, rules: TypographyRules) {
  const sorted = [...rules.viewingDistanceBands].sort((a, b) => a.maxDistanceMeters - b.maxDistanceMeters);
  return sorted.find((band) => distanceMeters <= band.maxDistanceMeters) ?? sorted[sorted.length - 1];
}

/**
 * Resolves a TypographyPlan purely from config (typography-rules.json) plus
 * the sign's viewing distance / importance / role. No font names or sizes
 * are chosen in code — only the band lookup and weighting logic live here.
 */
export function resolveTypographyPlan(args: TypographyResolutionArgs, rules: TypographyRules): TypographyPlan {
  const role = args.role ?? 'primary';
  const band = resolveViewingDistanceBand(args.distanceMeters, rules);
  const importanceWeight = rules.importanceWeight[args.importance];
  const roleScale = role === 'secondary' ? 1 / rules.scaleFactor : 1;

  const fontSizePt = band.minFontSizePt * importanceWeight * roleScale;
  const capHeightMm = band.capHeightMm * importanceWeight * roleScale;

  const fontWeight = role === 'secondary' ? rules.fontWeightRules.secondaryLabel : rules.fontWeightRules.primaryLabel;
  const fontCategory = role === 'secondary' ? 'sansSerifSecondary' : 'sansSerifPrimary';
  const alignment = rules.alignment[args.signType] ?? rules.alignment.default;

  return {
    fontSizePt,
    capHeightMm,
    fontWeight,
    fontCategory,
    alignment,
    lineSpacingFactor: rules.lineSpacingFactor,
    letterSpacingEm: rules.letterSpacingEm
  };
}
