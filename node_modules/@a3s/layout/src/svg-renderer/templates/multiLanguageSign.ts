import type { RenderArgs } from '@a3s/core';
import { resolveSecondaryTypography } from '../../typography';
import type { MmGrid } from '../../grid-system';
import type { ContentBlock } from '../slot-stack';
import { buildBrailleBlock } from '../braille-block';

export function buildMultiLanguageSignBlocks(args: RenderArgs, grid: MmGrid): ContentBlock[] {
  const { signage, typography, typographyRules, braille } = args;

  const blocks: ContentBlock[] = [
    { kind: 'text', role: 'textPrimary', content: signage.normalizedLabel, fontSizePt: typography.fontSizePt }
  ];

  if (signage.secondaryLabels?.length) {
    const secondaryTypography = resolveSecondaryTypography(signage, typographyRules);
    for (const secondary of signage.secondaryLabels) {
      blocks.push({ kind: 'text', role: 'textSecondary', content: secondary.label, fontSizePt: secondaryTypography.fontSizePt });
    }
  }

  blocks.push(...buildBrailleBlock(braille, grid, typography.fontSizePt));
  return blocks;
}
