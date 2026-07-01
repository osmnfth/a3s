"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const slot_stack_1 = require("./slot-stack");
const grid_system_1 = require("../grid-system");
const config = {
    unit: 'mm', grid: 4,
    margins: { top: 12, right: 12, bottom: 12, left: 12 },
    brailleOffsetFromTextMm: 6, brailleLineHeightMm: 10,
    minWidthMm: 150, minHeightMm: 100, signTemplates: {}
};
const grid = new grid_system_1.MmGrid(config);
(0, vitest_1.describe)('stackBlocks', () => {
    (0, vitest_1.it)('stacks three blocks and the third (braille) is always last', () => {
        const blocks = [
            { kind: 'text', role: 'textPrimary', content: 'Room', fontSizePt: 64 },
            { kind: 'text', role: 'textSecondary', content: 'Δωμάτιο', fontSizePt: 51 },
            { kind: 'braille', role: 'textPrimary', content: '⠗⠕⠕⠍', fontSizePt: 64, extraGapBeforeMm: 6 }
        ];
        const { slots } = (0, slot_stack_1.stackBlocks)(blocks, grid, 1.4);
        (0, vitest_1.expect)(slots).toHaveLength(3);
        const brailleSlot = slots[2];
        const lastTextSlot = slots[1];
        (0, vitest_1.expect)(brailleSlot.kind).toBe('braille');
        (0, vitest_1.expect)(brailleSlot.yMm).toBeGreaterThan(lastTextSlot.yMm);
    });
    (0, vitest_1.it)('enforces minimum dimensions from config', () => {
        const blocks = [
            { kind: 'text', role: 'textPrimary', content: 'Hi', fontSizePt: 24 }
        ];
        const { widthMm, heightMm } = (0, slot_stack_1.stackBlocks)(blocks, grid, 1.4);
        (0, vitest_1.expect)(widthMm).toBeGreaterThanOrEqual(150);
        (0, vitest_1.expect)(heightMm).toBeGreaterThanOrEqual(100);
    });
    (0, vitest_1.it)('dimensions are always multiples of grid size', () => {
        const blocks = [
            { kind: 'text', role: 'textPrimary', content: 'Test text', fontSizePt: 64 }
        ];
        const { widthMm, heightMm } = (0, slot_stack_1.stackBlocks)(blocks, grid, 1.4);
        (0, vitest_1.expect)(widthMm % 4).toBe(0);
        (0, vitest_1.expect)(heightMm % 4).toBe(0);
    });
});
//# sourceMappingURL=slot-stack.test.js.map