import type { A3SConfig, ExportFormat, LayoutRenderer, SignageGenerationResult, ThemeTokens, ValidationIssue } from '../types';
import type { ExportService } from '../types';
import { BrailleEngine } from '../braille-engine';
export type PipelineOutcome = {
    ok: true;
    result: SignageGenerationResult;
} | {
    ok: false;
    issues: ValidationIssue[];
};
export interface SignagePipelineDeps {
    layoutRenderer: LayoutRenderer;
    config: A3SConfig;
    brailleEngine?: BrailleEngine;
    exportService?: ExportService;
}
export interface GenerateOptions {
    theme?: Partial<ThemeTokens>;
    formats?: ExportFormat[];
}
/**
 * Composition-root-agnostic orchestrator: validate -> braille -> typography
 * -> layout -> compliance -> export. Depends only on core ports/types, so it
 * can run with any LayoutRenderer/ExportService implementation injected by
 * the caller (the api package wires in the real layout/export packages).
 */
export declare class SignagePipeline {
    private readonly deps;
    constructor(deps: SignagePipelineDeps);
    generate(input: unknown, options?: GenerateOptions): Promise<PipelineOutcome>;
    generateBatch(inputs: unknown[], options?: GenerateOptions): Promise<PipelineOutcome[]>;
    private buildComplianceReport;
}
//# sourceMappingURL=SignagePipeline.d.ts.map