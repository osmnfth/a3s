import { SignagePipeline } from '@a3s/core';
/**
 * The only place in A3S where concrete implementations are instantiated and
 * injected into the pipeline. Swap any adapter (layout, export, braille)
 * without touching business logic by changing only this file.
 */
export declare function createPipeline(configDir?: string): SignagePipeline;
//# sourceMappingURL=composition.d.ts.map