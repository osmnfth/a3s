"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.el = el;
exports.textEl = textEl;
exports.serializeNode = serializeNode;
exports.serializeSvgDocument = serializeSvgDocument;
function el(tag, attrs = {}, children = []) {
    return { tag, attrs, children };
}
function textEl(tag, attrs, text) {
    return { tag, attrs, text };
}
function escapeXml(value) {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}
function serializeAttrs(attrs = {}) {
    return Object.entries(attrs)
        .map(([key, value]) => `${key}="${escapeXml(String(value))}"`)
        .join(' ');
}
function serializeNode(node) {
    const attrs = serializeAttrs(node.attrs);
    const openTag = attrs ? `<${node.tag} ${attrs}>` : `<${node.tag}>`;
    if (node.text !== undefined) {
        return `${openTag}${escapeXml(node.text)}</${node.tag}>`;
    }
    const children = (node.children ?? []).map(serializeNode).join('');
    return `${openTag}${children}</${node.tag}>`;
}
function serializeSvgDocument(root) {
    return `<?xml version="1.0" encoding="UTF-8"?>\n${serializeNode(root)}`;
}
//# sourceMappingURL=svg-ast.js.map