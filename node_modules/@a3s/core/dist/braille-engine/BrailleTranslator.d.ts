import type { BrailleConfig, BrailleResult } from '../types';
export interface BrailleTranslator {
    readonly engineName: BrailleResult['engine'];
    translate(text: string, languageCode: string, config: BrailleConfig): Promise<BrailleResult>;
}
export declare class BrailleEngineError extends Error {
    readonly cause?: unknown;
    constructor(message: string, cause?: unknown);
}
//# sourceMappingURL=BrailleTranslator.d.ts.map