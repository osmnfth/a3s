"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildDirectionalSignBlocks = buildDirectionalSignBlocks;
const typography_1 = require("../../typography");
const braille_block_1 = require("../braille-block");
const ARROW_ICON_SIZE_MM = 20;
function buildDirectionalSignBlocks(args, grid) {
    const { signage, typography, typographyRules, braille } = args;
    const blocks = [
        {
            kind: 'icon',
            role: 'navigationIndicator',
            fontSizePt: typography.fontSizePt,
            widthMm: ARROW_ICON_SIZE_MM,
            heightMm: ARROW_ICON_SIZE_MM
        },
        { kind: 'text', role: 'textPrimary', content: signage.normalizedLabel, fontSizePt: typography.fontSizePt }
    ];
    if (signage.destinations?.length) {
        const secondaryTypography = (0, typography_1.resolveSecondaryTypography)(signage, typographyRules);
        for (const destination of signage.destinations) {
            blocks.push({
                kind: 'text',
                role: 'textSecondary',
                content: `${destination.label} — ${destination.direction}`,
                fontSizePt: secondaryTypography.fontSizePt
            });
        }
    }
    blocks.push(...(0, braille_block_1.buildBrailleBlock)(braille, grid, typography.fontSizePt));
    return blocks;
}
//# sourceMappingURL=directionalSign.js.map