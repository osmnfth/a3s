import type { BrailleConfig, BrailleResult } from '../types';
import type { BrailleTranslator } from './BrailleTranslator';
import { LiblouisWasmAdapter } from './LiblouisWasmAdapter';
import { MockBrailleAdapter } from './MockBrailleAdapter';

/**
 * Tries the real Liblouis adapter first and transparently falls back to the
 * mock adapter if it fails (missing WASM asset, unsupported table, etc.),
 * per the spec's "must support fallback if Liblouis fails" requirement.
 * The fallback is only attempted when `braille.json`'s `fallback.enabled` is true.
 */
export class BrailleEngine {
  constructor(
    private readonly primary: BrailleTranslator = new LiblouisWasmAdapter(),
    private readonly fallback: BrailleTranslator = new MockBrailleAdapter()
  ) {}

  async translate(text: string, languageCode: string, config: BrailleConfig): Promise<BrailleResult> {
    try {
      return await this.primary.translate(text, languageCode, config);
    } catch (cause) {
      if (!config.fallback.enabled) {
        throw cause;
      }
      const result = await this.fallback.translate(text, languageCode, config);
      const reason = cause instanceof Error ? cause.message : String(cause);
      return {
        ...result,
        warnings: [`Primary Braille engine "${this.primary.engineName}" failed: ${reason}`, ...result.warnings]
      };
    }
  }
}
