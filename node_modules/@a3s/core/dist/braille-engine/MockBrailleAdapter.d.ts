import type { BrailleConfig, BrailleResult } from '../types';
import type { BrailleTranslator } from './BrailleTranslator';
/**
 * Deterministic, non-compliant placeholder translator. It is NOT a real
 * Braille transcription engine — it only covers Latin letters/digits and
 * marks every other character (including Greek) with a filler cell. Used
 * only as a last-resort fallback when the real Liblouis adapter fails, and
 * always reports itself as `engine: 'mock'` with a warning so callers never
 * mistake it for compliant output.
 */
export declare class MockBrailleAdapter implements BrailleTranslator {
    readonly engineName: "mock";
    translate(text: string, languageCode: string, config: BrailleConfig): Promise<BrailleResult>;
}
//# sourceMappingURL=MockBrailleAdapter.d.ts.map