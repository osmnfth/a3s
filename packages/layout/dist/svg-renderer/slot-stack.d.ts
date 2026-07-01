import type { LayoutSlot, LayoutSlotKind, SemanticRole } from '@a3s/core';
import { MmGrid } from '../grid-system';
export interface ContentBlock {
    kind: LayoutSlotKind;
    role: SemanticRole;
    content?: string;
    fontSizePt: number;
    widthMm?: number;
    heightMm?: number;
    /** Extra vertical gap before this block — used to enforce the Braille-below-text offset. */
    extraGapBeforeMm?: number;
}
export interface StackResult {
    slots: LayoutSlot[];
    widthMm: number;
    heightMm: number;
}
/**
 * Shared layout primitive for every sign template: stacks content blocks
 * vertically in document order. Because every sign template appends its
 * Braille block last, Braille always ends up positioned below the text it
 * transcribes — that invariant lives here once instead of in each template.
 */
export declare function stackBlocks(blocks: ContentBlock[], grid: MmGrid, lineSpacingFactor: number): StackResult;
//# sourceMappingURL=slot-stack.d.ts.map