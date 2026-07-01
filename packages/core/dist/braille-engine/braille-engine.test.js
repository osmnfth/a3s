"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const BrailleEngine_1 = require("./BrailleEngine");
const MockBrailleAdapter_1 = require("./MockBrailleAdapter");
const BrailleTranslator_1 = require("./BrailleTranslator");
const config = {
    encoding: 'utf-8',
    forceUppercase: false,
    tablePrefix: 'tables/',
    displayTable: 'unicode.dis',
    languageTables: { el: 'el.ctb', en: 'en-us-g2.ctb' },
    fallback: { enabled: true, engine: 'mock' }
};
(0, vitest_1.describe)('MockBrailleAdapter', () => {
    const adapter = new MockBrailleAdapter_1.MockBrailleAdapter();
    (0, vitest_1.it)('always reports engine as mock', async () => {
        const result = await adapter.translate('hello', 'en', config);
        (0, vitest_1.expect)(result.engine).toBe('mock');
    });
    (0, vitest_1.it)('includes a non-compliant placeholder warning', async () => {
        const result = await adapter.translate('hello', 'en', config);
        (0, vitest_1.expect)(result.warnings.some((w) => w.includes('non-compliant'))).toBe(true);
    });
    (0, vitest_1.it)('maps Latin letters deterministically', async () => {
        const r1 = await adapter.translate('abc', 'en', config);
        const r2 = await adapter.translate('abc', 'en', config);
        (0, vitest_1.expect)(r1.unicodeBraille).toBe(r2.unicodeBraille);
    });
    (0, vitest_1.it)('emits an unsupported-character warning for Greek text', async () => {
        const result = await adapter.translate('αβγ', 'el', config);
        (0, vitest_1.expect)(result.warnings.some((w) => w.includes('unsupported') || w.includes('filler'))).toBe(true);
    });
});
(0, vitest_1.describe)('BrailleEngine fallback', () => {
    (0, vitest_1.it)('falls back to mock when the primary adapter throws', async () => {
        const alwaysThrows = {
            engineName: 'liblouis-wasm',
            translate: async () => { throw new BrailleTranslator_1.BrailleEngineError('WASM unavailable (test)'); }
        };
        const engine = new BrailleEngine_1.BrailleEngine(alwaysThrows, new MockBrailleAdapter_1.MockBrailleAdapter());
        const result = await engine.translate('hello', 'en', config);
        (0, vitest_1.expect)(result.engine).toBe('mock');
        (0, vitest_1.expect)(result.warnings.some((w) => w.includes('WASM unavailable'))).toBe(true);
    });
    (0, vitest_1.it)('re-throws when fallback is disabled', async () => {
        const noFallbackConfig = { ...config, fallback: { enabled: false, engine: 'mock' } };
        const alwaysThrows = {
            engineName: 'liblouis-wasm',
            translate: async () => { throw new BrailleTranslator_1.BrailleEngineError('WASM unavailable'); }
        };
        const engine = new BrailleEngine_1.BrailleEngine(alwaysThrows, new MockBrailleAdapter_1.MockBrailleAdapter());
        await (0, vitest_1.expect)(engine.translate('hello', 'en', noFallbackConfig)).rejects.toThrow('WASM unavailable');
    });
});
//# sourceMappingURL=braille-engine.test.js.map