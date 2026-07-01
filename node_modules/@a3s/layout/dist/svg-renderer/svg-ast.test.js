"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const svg_ast_1 = require("./svg-ast");
(0, vitest_1.describe)('SVG AST serializer', () => {
    (0, vitest_1.it)('serializes an empty element', () => {
        (0, vitest_1.expect)((0, svg_ast_1.serializeNode)((0, svg_ast_1.el)('rect'))).toBe('<rect></rect>');
    });
    (0, vitest_1.it)('serializes attributes', () => {
        const node = (0, svg_ast_1.el)('rect', { x: 0, y: 0, width: 100, fill: '#fff' });
        (0, vitest_1.expect)((0, svg_ast_1.serializeNode)(node)).toBe('<rect x="0" y="0" width="100" fill="#fff"></rect>');
    });
    (0, vitest_1.it)('escapes XML special characters in attribute values', () => {
        const node = (0, svg_ast_1.el)('text', { class: 'a&b' });
        (0, vitest_1.expect)((0, svg_ast_1.serializeNode)(node)).toContain('a&amp;b');
    });
    (0, vitest_1.it)('escapes XML special characters in text content', () => {
        const node = (0, svg_ast_1.textEl)('text', {}, '<Greek & Braille>');
        (0, vitest_1.expect)((0, svg_ast_1.serializeNode)(node)).toContain('&lt;Greek &amp; Braille&gt;');
    });
    (0, vitest_1.it)('nests children correctly', () => {
        const parent = (0, svg_ast_1.el)('g', {}, [(0, svg_ast_1.el)('rect', { x: 1 }), (0, svg_ast_1.el)('rect', { x: 2 })]);
        const svg = (0, svg_ast_1.serializeNode)(parent);
        (0, vitest_1.expect)(svg).toContain('<g>');
        (0, vitest_1.expect)(svg).toContain('x="1"');
        (0, vitest_1.expect)(svg).toContain('x="2"');
    });
    (0, vitest_1.it)('serializeSvgDocument adds XML declaration', () => {
        const root = (0, svg_ast_1.el)('svg');
        (0, vitest_1.expect)((0, svg_ast_1.serializeSvgDocument)(root)).toMatch(/^<\?xml/);
    });
});
//# sourceMappingURL=svg-ast.test.js.map