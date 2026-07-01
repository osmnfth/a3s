export interface SvgNode {
  tag: string;
  attrs?: Record<string, string | number>;
  children?: SvgNode[];
  text?: string;
}

export function el(tag: string, attrs: Record<string, string | number> = {}, children: SvgNode[] = []): SvgNode {
  return { tag, attrs, children };
}

export function textEl(tag: string, attrs: Record<string, string | number>, text: string): SvgNode {
  return { tag, attrs, text };
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function serializeAttrs(attrs: Record<string, string | number> = {}): string {
  return Object.entries(attrs)
    .map(([key, value]) => `${key}="${escapeXml(String(value))}"`)
    .join(' ');
}

export function serializeNode(node: SvgNode): string {
  const attrs = serializeAttrs(node.attrs);
  const openTag = attrs ? `<${node.tag} ${attrs}>` : `<${node.tag}>`;
  if (node.text !== undefined) {
    return `${openTag}${escapeXml(node.text)}</${node.tag}>`;
  }
  const children = (node.children ?? []).map(serializeNode).join('');
  return `${openTag}${children}</${node.tag}>`;
}

export function serializeSvgDocument(root: SvgNode): string {
  return `<?xml version="1.0" encoding="UTF-8"?>\n${serializeNode(root)}`;
}
