import type { RenderArgs } from '@a3s/core';
import { resolveSecondaryTypography } from '../../typography';
import type { MmGrid } from '../../grid-system';
import type { ContentBlock } from '../slot-stack';
import { buildBrailleBlock } from '../braille-block';

const ARROW_ICON_SIZE_MM = 20;

export function buildDirectionalSignBlocks(args: RenderArgs, grid: MmGrid): ContentBlock[] {
  const { signage, typography, typographyRules, braille } = args;

  const blocks: ContentBlock[] = [
    {
      kind: 'icon',
      role: 'navigationIndicator',
      fontSizePt: typography.fontSizePt,
      widthMm: ARROW_ICON_SIZE_MM,
      heightMm: ARROW_ICON_SIZE_MM
    },
    { kind: 'text', role: 'textPrimary', content: signage.normalizedLabel, fontSizePt: typography.fontSizePt }
  ];

  if (signage.destinations?.length) {
    const secondaryTypography = resolveSecondaryTypography(signage, typographyRules);
    for (const destination of signage.destinations) {
      blocks.push({
        kind: 'text',
        role: 'textSecondary',
        content: `${destination.label} — ${destination.direction}`,
        fontSizePt: secondaryTypography.fontSizePt
      });
    }
  }

  blocks.push(...buildBrailleBlock(braille, grid, typography.fontSizePt));
  return blocks;
}
