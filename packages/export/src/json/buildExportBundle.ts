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
export function buildExportBundle(
  plan: SignLayoutPlan,
  context: { signage: ValidatedSignage; braille?: BrailleResult; typography: TypographyPlan }
): CmsExportBundle {
  return {
    signage: context.signage,
    braille: context.braille,
    typography: context.typography,
    layoutMetadata: {
      signId: plan.signId,
      widthMm: plan.widthMm,
      heightMm: plan.heightMm,
      grid: plan.grid,
      slots: plan.slots,
      theme: plan.theme
    }
  };
}
