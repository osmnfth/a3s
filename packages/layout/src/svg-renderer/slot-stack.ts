import type { LayoutSlot, LayoutSlotKind, SemanticRole } from '@a3s/core';
import { MmGrid, estimateTextWidthMm, lineHeightMm } from '../grid-system';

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
export function stackBlocks(blocks: ContentBlock[], grid: MmGrid, lineSpacingFactor: number): StackResult {
  const originX = grid.contentOriginX();
  let cursorY = grid.contentOriginY();
  const slots: LayoutSlot[] = [];
  let maxContentWidthMm = 0;

  for (const block of blocks) {
    cursorY += block.extraGapBeforeMm ?? 0;

    const isBraille = block.kind === 'braille';
    const hMm = block.heightMm ?? (isBraille ? grid.brailleLineHeightMm : lineHeightMm(block.fontSizePt, lineSpacingFactor));
    const wMm = block.widthMm ?? (block.content ? estimateTextWidthMm(block.content, block.fontSizePt) : 0);
    maxContentWidthMm = Math.max(maxContentWidthMm, wMm);

    slots.push({
      kind: block.kind,
      xMm: originX,
      yMm: cursorY,
      wMm,
      hMm,
      content: block.content,
      role: block.role,
      fontSizePt: block.fontSizePt
    });

    cursorY += hMm;
  }

  const minDimensions = grid.minDimensions();
  const widthMm = Math.max(grid.snap(originX + maxContentWidthMm + grid.margins.right), minDimensions.widthMm);
  const heightMm = Math.max(grid.snap(cursorY + grid.margins.bottom), minDimensions.heightMm);

  return { slots, widthMm, heightMm };
}
