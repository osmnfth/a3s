import type { Importance, SignType, TypographyPlan, TypographyRules } from '../types';
export interface TypographyResolutionArgs {
    distanceMeters: number;
    importance: Importance;
    signType: SignType;
    role?: 'primary' | 'secondary';
}
export declare function resolveViewingDistanceBand(distanceMeters: number, rules: TypographyRules): import("../types").ViewingDistanceBand;
/**
 * Resolves a TypographyPlan purely from config (typography-rules.json) plus
 * the sign's viewing distance / importance / role. No font names or sizes
 * are chosen in code — only the band lookup and weighting logic live here.
 */
export declare function resolveTypographyPlan(args: TypographyResolutionArgs, rules: TypographyRules): TypographyPlan;
//# sourceMappingURL=typography-rules.d.ts.map