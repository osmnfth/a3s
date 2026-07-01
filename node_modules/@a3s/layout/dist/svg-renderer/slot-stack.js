"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.stackBlocks = stackBlocks;
const grid_system_1 = require("../grid-system");
/**
 * Shared layout primitive for every sign template: stacks content blocks
 * vertically in document order. Because every sign template appends its
 * Braille block last, Braille always ends up positioned below the text it
 * transcribes — that invariant lives here once instead of in each template.
 */
function stackBlocks(blocks, grid, lineSpacingFactor) {
    const originX = grid.contentOriginX();
    let cursorY = grid.contentOriginY();
    const slots = [];
    let maxContentWidthMm = 0;
    for (const block of blocks) {
        cursorY += block.extraGapBeforeMm ?? 0;
        const isBraille = block.kind === 'braille';
        const hMm = block.heightMm ?? (isBraille ? grid.brailleLineHeightMm : (0, grid_system_1.lineHeightMm)(block.fontSizePt, lineSpacingFactor));
        const wMm = block.widthMm ?? (block.content ? (0, grid_system_1.estimateTextWidthMm)(block.content, block.fontSizePt) : 0);
        maxContentWidthMm = Math.max(maxContentWidthMm, wMm);
        slots.push({
            kind: block.kind,
            xMm: originX,
            yMm: cursorY,
            wMm,
            hMm,
            content: block.content,
            role: block.role,
            fontSizePt: block.fontSizePt
        });
        cursorY += hMm;
    }
    const minDimensions = grid.minDimensions();
    const widthMm = Math.max(grid.snap(originX + maxContentWidthMm + grid.margins.right), minDimensions.widthMm);
    const heightMm = Math.max(grid.snap(cursorY + grid.margins.bottom), minDimensions.heightMm);
    return { slots, widthMm, heightMm };
}
//# sourceMappingURL=slot-stack.js.map