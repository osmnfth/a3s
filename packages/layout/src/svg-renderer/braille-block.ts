import type { BrailleResult } from '@a3s/core';
import type { MmGrid } from '../grid-system';
import type { ContentBlock } from './slot-stack';

/** Builds the (always-last) Braille block, offset below the preceding text per layout.json. */
export function buildBrailleBlock(braille: BrailleResult | undefined, grid: MmGrid, fontSizePt: number): ContentBlock[] {
  if (!braille) return [];
  return [
    {
      kind: 'braille',
      role: 'textPrimary',
      content: braille.unicodeBraille,
      fontSizePt,
      extraGapBeforeMm: grid.brailleOffsetFromTextMm
    }
  ];
}
