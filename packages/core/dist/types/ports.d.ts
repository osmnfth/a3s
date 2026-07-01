import type { BrailleResult, SignLayoutPlan, ThemeTokens, TypographyPlan, ValidatedSignage } from './domain';
import type { LayoutConfig, TypographyRules } from './config';
export interface RenderArgs {
    signage: ValidatedSignage;
    braille?: BrailleResult;
    typography: TypographyPlan;
    typographyRules: TypographyRules;
    theme: ThemeTokens;
    layoutConfig: LayoutConfig;
}
export interface LayoutRenderer {
    render(args: RenderArgs): SignLayoutPlan;
}
export type ExportFormat = 'svg' | 'pdf' | 'json';
export interface ExportBundle {
    svg?: string;
    pdf?: Buffer;
    json?: object;
}
export interface ExportService {
    exportAll(plan: SignLayoutPlan, formats: ExportFormat[], context: ExportContext): Promise<ExportBundle>;
}
export interface ExportContext {
    signage: ValidatedSignage;
    braille?: BrailleResult;
    typography: TypographyPlan;
}
//# sourceMappingURL=ports.d.ts.map