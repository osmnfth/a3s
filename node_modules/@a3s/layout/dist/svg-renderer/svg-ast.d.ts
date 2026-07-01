export interface SvgNode {
    tag: string;
    attrs?: Record<string, string | number>;
    children?: SvgNode[];
    text?: string;
}
export declare function el(tag: string, attrs?: Record<string, string | number>, children?: SvgNode[]): SvgNode;
export declare function textEl(tag: string, attrs: Record<string, string | number>, text: string): SvgNode;
export declare function serializeNode(node: SvgNode): string;
export declare function serializeSvgDocument(root: SvgNode): string;
//# sourceMappingURL=svg-ast.d.ts.map