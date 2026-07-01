"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildMultiLanguageSignBlocks = buildMultiLanguageSignBlocks;
const typography_1 = require("../../typography");
const braille_block_1 = require("../braille-block");
function buildMultiLanguageSignBlocks(args, grid) {
    const { signage, typography, typographyRules, braille } = args;
    const blocks = [
        { kind: 'text', role: 'textPrimary', content: signage.normalizedLabel, fontSizePt: typography.fontSizePt }
    ];
    if (signage.secondaryLabels?.length) {
        const secondaryTypography = (0, typography_1.resolveSecondaryTypography)(signage, typographyRules);
        for (const secondary of signage.secondaryLabels) {
            blocks.push({ kind: 'text', role: 'textSecondary', content: secondary.label, fontSizePt: secondaryTypography.fontSizePt });
        }
    }
    blocks.push(...(0, braille_block_1.buildBrailleBlock)(braille, grid, typography.fontSizePt));
    return blocks;
}
//# sourceMappingURL=multiLanguageSign.js.map