import type { BrailleConfig, BrailleResult } from '../types';
import type { BrailleTranslator } from './BrailleTranslator';
/**
 * Tries the real Liblouis adapter first and transparently falls back to the
 * mock adapter if it fails (missing WASM asset, unsupported table, etc.),
 * per the spec's "must support fallback if Liblouis fails" requirement.
 * The fallback is only attempted when `braille.json`'s `fallback.enabled` is true.
 */
export declare class BrailleEngine {
    private readonly primary;
    private readonly fallback;
    constructor(primary?: BrailleTranslator, fallback?: BrailleTranslator);
    translate(text: string, languageCode: string, config: BrailleConfig): Promise<BrailleResult>;
}
//# sourceMappingURL=BrailleEngine.d.ts.map