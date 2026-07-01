import type { BrailleResult } from '@a3s/core';
import type { MmGrid } from '../grid-system';
import type { ContentBlock } from './slot-stack';
/** Builds the (always-last) Braille block, offset below the preceding text per layout.json. */
export declare function buildBrailleBlock(braille: BrailleResult | undefined, grid: MmGrid, fontSizePt: number): ContentBlock[];
//# sourceMappingURL=braille-block.d.ts.map