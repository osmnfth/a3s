import type { RenderArgs } from '@a3s/core';
import type { MmGrid } from '../../grid-system';
import type { ContentBlock } from '../slot-stack';
import { buildBrailleBlock } from '../braille-block';

export function buildCorridorSignBlocks(args: RenderArgs, grid: MmGrid): ContentBlock[] {
  const { signage, typography, braille } = args;

  const destinationRows = signage.destinations?.length
    ? signage.destinations
    : [{ label: signage.normalizedLabel, direction: '' }];

  const blocks: ContentBlock[] = destinationRows.map((row) => ({
    kind: 'text',
    role: 'textPrimary',
    content: row.direction ? `${row.label} — ${row.direction}` : row.label,
    fontSizePt: typography.fontSizePt
  }));

  blocks.push(...buildBrailleBlock(braille, grid, typography.fontSizePt));
  return blocks;
}
