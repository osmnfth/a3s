"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const SignagePipeline_1 = require("./SignagePipeline");
const braille_engine_1 = require("../braille-engine");
const rules_engine_1 = require("../rules-engine");
const node_path_1 = require("node:path");
const CONFIG_DIR = (0, node_path_1.resolve)(__dirname, '..', '..', '..', '..', 'config');
/** Minimal stub renderer for unit tests — no layout package dependency here. */
const stubRenderer = {
    render(args) {
        return {
            signId: args.signage.id,
            widthMm: 200, heightMm: 100, grid: 4,
            slots: [], theme: args.theme,
            svg: `<svg><text>${args.signage.normalizedLabel}</text></svg>`
        };
    }
};
(0, vitest_1.describe)('SignagePipeline (unit)', () => {
    const config = (0, rules_engine_1.loadConfig)(CONFIG_DIR);
    const pipeline = new SignagePipeline_1.SignagePipeline({
        config,
        brailleEngine: new braille_engine_1.BrailleEngine(new braille_engine_1.MockBrailleAdapter(), new braille_engine_1.MockBrailleAdapter()),
        layoutRenderer: stubRenderer
    });
    const specExample = {
        id: 'office-001',
        type: 'room_sign',
        label: 'Γραφείο Πρύτανη',
        language: 'el',
        braille: true,
        location: { building: 'A', floor: 2 },
        style: { importance: 'high' }
    };
    (0, vitest_1.it)('successfully processes the spec example payload', async () => {
        const outcome = await pipeline.generate(specExample);
        (0, vitest_1.expect)(outcome.ok).toBe(true);
        if (!outcome.ok)
            return;
        (0, vitest_1.expect)(outcome.result.signage.id).toBe('office-001');
        (0, vitest_1.expect)(outcome.result.braille?.engine).toBe('mock');
        (0, vitest_1.expect)(outcome.result.compliance.labelLengthPass).toBe(true);
    });
    (0, vitest_1.it)('typography.fontSizePt scales with importance=high vs low', async () => {
        const highOutcome = await pipeline.generate({ ...specExample, style: { importance: 'high' } });
        const lowOutcome = await pipeline.generate({ ...specExample, style: { importance: 'low' } });
        if (!highOutcome.ok || !lowOutcome.ok)
            throw new Error('pipeline failed');
        (0, vitest_1.expect)(highOutcome.result.typography.fontSizePt).toBeGreaterThan(lowOutcome.result.typography.fontSizePt);
    });
    (0, vitest_1.it)('skips Braille translation when braille: false', async () => {
        const outcome = await pipeline.generate({ ...specExample, braille: false });
        if (!outcome.ok)
            throw new Error('pipeline failed');
        (0, vitest_1.expect)(outcome.result.braille).toBeUndefined();
    });
    (0, vitest_1.it)('returns validation error for label longer than 40 chars', async () => {
        const outcome = await pipeline.generate({ ...specExample, label: 'Α'.repeat(41) });
        (0, vitest_1.expect)(outcome.ok).toBe(false);
    });
    (0, vitest_1.it)('returns validation error for missing required fields', async () => {
        const outcome = await pipeline.generate({ id: 'bad', label: 'Test' });
        (0, vitest_1.expect)(outcome.ok).toBe(false);
    });
    (0, vitest_1.it)('generateBatch processes multiple signs in parallel', async () => {
        const outcomes = await pipeline.generateBatch([specExample, specExample]);
        (0, vitest_1.expect)(outcomes).toHaveLength(2);
        (0, vitest_1.expect)(outcomes.every((o) => o.ok)).toBe(true);
    });
});
//# sourceMappingURL=pipeline.test.js.map