"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const MmGrid_1 = require("./MmGrid");
const config = {
    unit: 'mm',
    grid: 4,
    margins: { top: 12, right: 12, bottom: 12, left: 12 },
    brailleOffsetFromTextMm: 6,
    brailleLineHeightMm: 10,
    minWidthMm: 150,
    minHeightMm: 100,
    signTemplates: {}
};
(0, vitest_1.describe)('MmGrid', () => {
    const grid = new MmGrid_1.MmGrid(config);
    (0, vitest_1.it)('snaps to the nearest multiple of the grid size (4mm)', () => {
        (0, vitest_1.expect)(grid.snap(13)).toBe(16);
        (0, vitest_1.expect)(grid.snap(16)).toBe(16);
        (0, vitest_1.expect)(grid.snap(1)).toBe(4);
    });
    (0, vitest_1.it)('never snaps below grid size', () => {
        (0, vitest_1.expect)(grid.snap(0.1)).toBe(4);
    });
    (0, vitest_1.it)('contentOriginX equals left margin', () => {
        (0, vitest_1.expect)(grid.contentOriginX()).toBe(12);
    });
    (0, vitest_1.it)('contentOriginY equals top margin', () => {
        (0, vitest_1.expect)(grid.contentOriginY()).toBe(12);
    });
    (0, vitest_1.it)('minDimensions snaps to grid', () => {
        const { widthMm, heightMm } = grid.minDimensions();
        (0, vitest_1.expect)(widthMm % 4).toBe(0);
        (0, vitest_1.expect)(heightMm % 4).toBe(0);
        (0, vitest_1.expect)(widthMm).toBeGreaterThanOrEqual(150);
        (0, vitest_1.expect)(heightMm).toBeGreaterThanOrEqual(100);
    });
    (0, vitest_1.it)('exposes brailleOffsetFromTextMm', () => {
        (0, vitest_1.expect)(grid.brailleOffsetFromTextMm).toBe(6);
    });
});
//# sourceMappingURL=MmGrid.test.js.map