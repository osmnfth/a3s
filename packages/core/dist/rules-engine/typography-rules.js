"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolveViewingDistanceBand = resolveViewingDistanceBand;
exports.resolveTypographyPlan = resolveTypographyPlan;
function resolveViewingDistanceBand(distanceMeters, rules) {
    const sorted = [...rules.viewingDistanceBands].sort((a, b) => a.maxDistanceMeters - b.maxDistanceMeters);
    return sorted.find((band) => distanceMeters <= band.maxDistanceMeters) ?? sorted[sorted.length - 1];
}
/**
 * Resolves a TypographyPlan purely from config (typography-rules.json) plus
 * the sign's viewing distance / importance / role. No font names or sizes
 * are chosen in code — only the band lookup and weighting logic live here.
 */
function resolveTypographyPlan(args, rules) {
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
//# sourceMappingURL=typography-rules.js.map