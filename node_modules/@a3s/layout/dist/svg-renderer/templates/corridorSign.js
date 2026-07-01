"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildCorridorSignBlocks = buildCorridorSignBlocks;
const braille_block_1 = require("../braille-block");
function buildCorridorSignBlocks(args, grid) {
    const { signage, typography, braille } = args;
    const destinationRows = signage.destinations?.length
        ? signage.destinations
        : [{ label: signage.normalizedLabel, direction: '' }];
    const blocks = destinationRows.map((row) => ({
        kind: 'text',
        role: 'textPrimary',
        content: row.direction ? `${row.label} — ${row.direction}` : row.label,
        fontSizePt: typography.fontSizePt
    }));
    blocks.push(...(0, braille_block_1.buildBrailleBlock)(braille, grid, typography.fontSizePt));
    return blocks;
}
//# sourceMappingURL=corridorSign.js.map