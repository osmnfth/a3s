import { describe, it, expect } from 'vitest';
import { el, textEl, serializeNode, serializeSvgDocument } from './svg-ast';

describe('SVG AST serializer', () => {
  it('serializes an empty element', () => {
    expect(serializeNode(el('rect'))).toBe('<rect></rect>');
  });

  it('serializes attributes', () => {
    const node = el('rect', { x: 0, y: 0, width: 100, fill: '#fff' });
    expect(serializeNode(node)).toBe('<rect x="0" y="0" width="100" fill="#fff"></rect>');
  });

  it('escapes XML special characters in attribute values', () => {
    const node = el('text', { class: 'a&b' });
    expect(serializeNode(node)).toContain('a&amp;b');
  });

  it('escapes XML special characters in text content', () => {
    const node = textEl('text', {}, '<Greek & Braille>');
    expect(serializeNode(node)).toContain('&lt;Greek &amp; Braille&gt;');
  });

  it('nests children correctly', () => {
    const parent = el('g', {}, [el('rect', { x: 1 }), el('rect', { x: 2 })]);
    const svg = serializeNode(parent);
    expect(svg).toContain('<g>');
    expect(svg).toContain('x="1"');
    expect(svg).toContain('x="2"');
  });

  it('serializeSvgDocument adds XML declaration', () => {
    const root = el('svg');
    expect(serializeSvgDocument(root)).toMatch(/^<\?xml/);
  });
});
