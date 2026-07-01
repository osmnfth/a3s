import type { BrailleResult, SignLayoutPlan, TypographyPlan, ValidatedSignage } from '@a3s/core';
export interface CmsExportBundle {
    signage: ValidatedSignage;
    braille?: BrailleResult;
    typography: TypographyPlan;
    layoutMetadata: {
        signId: string;
        widthMm: number;
        heightMm: number;
        grid: number;
        slots: SignLayoutPlan['slots'];
        theme: SignLayoutPlan['theme'];
    };
}
/** Bundles signage + Braille + typography + layout metadata into one CMS/database-ready JSON object. */
export declare function buildExportBundle(plan: SignLayoutPlan, context: {
    signage: ValidatedSignage;
    braille?: BrailleResult;
    typography: TypographyPlan;
}): CmsExportBundle;
//# sourceMappingURL=buildExportBundle.d.ts.map