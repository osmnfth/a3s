"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildBrailleBlock = buildBrailleBlock;
/** Builds the (always-last) Braille block, offset below the preceding text per layout.json. */
function buildBrailleBlock(braille, grid, fontSizePt) {
    if (!braille)
        return [];
    return [
        {
            kind: 'braille',
            role: 'textPrimary',
            content: braille.unicodeBraille,
            fontSizePt,
            extraGapBeforeMm: grid.brailleOffsetFromTextMm
        }
    ];
}
//# sourceMappingURL=braille-block.js.map