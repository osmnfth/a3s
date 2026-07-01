import type { LayoutRenderer, LayoutSlot, RenderArgs, SignLayoutPlan, SignType } from '@a3s/core';
import { MmGrid } from '../grid-system';
import { stackBlocks, type ContentBlock } from './slot-stack';
import { buildRoomSignBlocks } from './templates/roomSign';
import { buildDirectionalSignBlocks } from './templates/directionalSign';
import { buildCorridorSignBlocks } from './templates/corridorSign';
import { buildMultiLanguageSignBlocks } from './templates/multiLanguageSign';
import { el, textEl, serializeSvgDocument, type SvgNode } from './svg-ast';

type BlockBuilder = (args: RenderArgs, grid: MmGrid) => ContentBlock[];

const BLOCK_BUILDERS: Record<SignType, BlockBuilder> = {
  room_sign: buildRoomSignBlocks,
  directional: buildDirectionalSignBlocks,
  corridor: buildCorridorSignBlocks,
  multi_language: buildMultiLanguageSignBlocks
};

/** Implements core's LayoutRenderer port using the mm grid + SVG AST in this package. */
export class SvgLayoutRenderer implements LayoutRenderer {
  render(args: RenderArgs): SignLayoutPlan {
    const grid = new MmGrid(args.layoutConfig);
    const builder = BLOCK_BUILDERS[args.signage.type];
    if (!builder) {
      throw new Error(`No layout template registered for sign type "${args.signage.type}".`);
    }

    const blocks = builder(args, grid);
    const { slots, widthMm, heightMm } = stackBlocks(blocks, grid, args.typography.lineSpacingFactor);
    const svg = renderSvgDocument(slots, widthMm, heightMm, args);

    return {
      signId: args.signage.id,
      widthMm,
      heightMm,
      grid: grid.unitSizeMm,
      slots,
      theme: args.theme,
      svg
    };
  }
}

function renderSvgDocument(slots: LayoutSlot[], widthMm: number, heightMm: number, args: RenderArgs): string {
  const children: SvgNode[] = [
    el('rect', { x: 0, y: 0, width: widthMm, height: heightMm, class: 'background', fill: args.theme.background })
  ];

  for (const slot of slots) {
    if (slot.kind === 'icon') {
      children.push(
        el('rect', {
          x: slot.xMm,
          y: slot.yMm,
          width: slot.wMm,
          height: slot.hMm,
          class: 'icon-navigation-indicator',
          fill: args.theme.navigationIndicator
        })
      );
      continue;
    }

    const fill = slot.kind === 'braille' ? args.theme.textPrimary : args.theme[slot.role];
    children.push(
      textEl(
        'text',
        {
          x: slot.xMm,
          y: slot.yMm + slot.hMm * 0.8,
          class: `${slot.kind}-${slot.role}`,
          'font-size': `${slot.fontSizePt ?? args.typography.fontSizePt}pt`,
          'font-weight': args.typography.fontWeight,
          'text-anchor': args.typography.alignment === 'center' ? 'middle' : 'start',
          fill
        },
        slot.content ?? ''
      )
    );
  }

  const root = el(
    'svg',
    {
      xmlns: 'http://www.w3.org/2000/svg',
      width: `${widthMm}mm`,
      height: `${heightMm}mm`,
      viewBox: `0 0 ${widthMm} ${heightMm}`
    },
    children
  );
  return serializeSvgDocument(root);
}
