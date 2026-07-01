"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SvgLayoutRenderer = void 0;
const grid_system_1 = require("../grid-system");
const slot_stack_1 = require("./slot-stack");
const roomSign_1 = require("./templates/roomSign");
const directionalSign_1 = require("./templates/directionalSign");
const corridorSign_1 = require("./templates/corridorSign");
const multiLanguageSign_1 = require("./templates/multiLanguageSign");
const svg_ast_1 = require("./svg-ast");
const BLOCK_BUILDERS = {
    room_sign: roomSign_1.buildRoomSignBlocks,
    directional: directionalSign_1.buildDirectionalSignBlocks,
    corridor: corridorSign_1.buildCorridorSignBlocks,
    multi_language: multiLanguageSign_1.buildMultiLanguageSignBlocks
};
/** Implements core's LayoutRenderer port using the mm grid + SVG AST in this package. */
class SvgLayoutRenderer {
    render(args) {
        const grid = new grid_system_1.MmGrid(args.layoutConfig);
        const builder = BLOCK_BUILDERS[args.signage.type];
        if (!builder) {
            throw new Error(`No layout template registered for sign type "${args.signage.type}".`);
        }
        const blocks = builder(args, grid);
        const { slots, widthMm, heightMm } = (0, slot_stack_1.stackBlocks)(blocks, grid, args.typography.lineSpacingFactor);
        const svg = renderSvgDocument(slots, widthMm, heightMm, args);
        return {
            signId: args.signage.id,
            widthMm,
            heightMm,
            grid: grid.unitSizeMm,
            slots,
            theme: args.theme,
            svg
        };
    }
}
exports.SvgLayoutRenderer = SvgLayoutRenderer;
function renderSvgDocument(slots, widthMm, heightMm, args) {
    const children = [
        (0, svg_ast_1.el)('rect', { x: 0, y: 0, width: widthMm, height: heightMm, class: 'background', fill: args.theme.background })
    ];
    for (const slot of slots) {
        if (slot.kind === 'icon') {
            children.push((0, svg_ast_1.el)('rect', {
                x: slot.xMm,
                y: slot.yMm,
                width: slot.wMm,
                height: slot.hMm,
                class: 'icon-navigation-indicator',
                fill: args.theme.navigationIndicator
            }));
            continue;
        }
        const fill = slot.kind === 'braille' ? args.theme.textPrimary : args.theme[slot.role];
        children.push((0, svg_ast_1.textEl)('text', {
            x: slot.xMm,
            y: slot.yMm + slot.hMm * 0.8,
            class: `${slot.kind}-${slot.role}`,
            'font-size': `${slot.fontSizePt ?? args.typography.fontSizePt}pt`,
            'font-weight': args.typography.fontWeight,
            'text-anchor': args.typography.alignment === 'center' ? 'middle' : 'start',
            fill
        }, slot.content ?? ''));
    }
    const root = (0, svg_ast_1.el)('svg', {
        xmlns: 'http://www.w3.org/2000/svg',
        width: `${widthMm}mm`,
        height: `${heightMm}mm`,
        viewBox: `0 0 ${widthMm} ${heightMm}`
    }, children);
    return (0, svg_ast_1.serializeSvgDocument)(root);
}
//# sourceMappingURL=renderSign.js.map