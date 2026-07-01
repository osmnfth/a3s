"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BrailleEngine = void 0;
const LiblouisWasmAdapter_1 = require("./LiblouisWasmAdapter");
const MockBrailleAdapter_1 = require("./MockBrailleAdapter");
/**
 * Tries the real Liblouis adapter first and transparently falls back to the
 * mock adapter if it fails (missing WASM asset, unsupported table, etc.),
 * per the spec's "must support fallback if Liblouis fails" requirement.
 * The fallback is only attempted when `braille.json`'s `fallback.enabled` is true.
 */
class BrailleEngine {
    primary;
    fallback;
    constructor(primary = new LiblouisWasmAdapter_1.LiblouisWasmAdapter(), fallback = new MockBrailleAdapter_1.MockBrailleAdapter()) {
        this.primary = primary;
        this.fallback = fallback;
    }
    async translate(text, languageCode, config) {
        try {
            return await this.primary.translate(text, languageCode, config);
        }
        catch (cause) {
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
exports.BrailleEngine = BrailleEngine;
//# sourceMappingURL=BrailleEngine.js.map