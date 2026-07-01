import type { BrailleConfig, BrailleResult } from '../types';
import type { BrailleTranslator } from './BrailleTranslator';
/**
 * Real Braille translator backed by the official liblouis emscripten/WASM
 * build (`liblouis` + `liblouis-build` on npm). Works cross-platform with no
 * native compilation or system-level liblouis install. Resolves the table
 * file purely from `braille.json` config — never hardcodes a language table.
 */
export declare class LiblouisWasmAdapter implements BrailleTranslator {
    readonly engineName: "liblouis-wasm";
    translate(text: string, languageCode: string, config: BrailleConfig): Promise<BrailleResult>;
}
//# sourceMappingURL=LiblouisWasmAdapter.d.ts.map