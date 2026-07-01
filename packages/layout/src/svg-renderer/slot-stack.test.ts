import { describe, it, expect } from 'vitest';
import { stackBlocks } from './slot-stack';
import { MmGrid } from '../grid-system';
import type { LayoutConfig } from '@a3s/core';

const config: LayoutConfig = {
  unit: 'mm', grid: 4,
  margins: { top: 12, right: 12, bottom: 12, left: 12 },
  brailleOffsetFromTextMm: 6, brailleLineHeightMm: 10,
  minWidthMm: 150, minHeightMm: 100, signTemplates: {}
};
const grid = new MmGrid(config);

describe('stackBlocks', () => {
  it('stacks three blocks and the third (braille) is always last', () => {
    const blocks = [
      { kind: 'text' as const, role: 'textPrimary' as const, content: 'Room', fontSizePt: 64 },
      { kind: 'text' as const, role: 'textSecondary' as const, content: 'Δωμάτιο', fontSizePt: 51 },
      { kind: 'braille' as const, role: 'textPrimary' as const, content: '⠗⠕⠕⠍', fontSizePt: 64, extraGapBeforeMm: 6 }
    ];
    const { slots } = stackBlocks(blocks, grid, 1.4);

    expect(slots).toHaveLength(3);
    const brailleSlot = slots[2];
    const lastTextSlot = slots[1];
    expect(brailleSlot.kind).toBe('braille');
    expect(brailleSlot.yMm).toBeGreaterThan(lastTextSlot.yMm);
  });

  it('enforces minimum dimensions from config', () => {
    const blocks = [
      { kind: 'text' as const, role: 'textPrimary' as const, content: 'Hi', fontSizePt: 24 }
    ];
    const { widthMm, heightMm } = stackBlocks(blocks, grid, 1.4);
    expect(widthMm).toBeGreaterThanOrEqual(150);
    expect(heightMm).toBeGreaterThanOrEqual(100);
  });

  it('dimensions are always multiples of grid size', () => {
    const blocks = [
      { kind: 'text' as const, role: 'textPrimary' as const, content: 'Test text', fontSizePt: 64 }
    ];
    const { widthMm, heightMm } = stackBlocks(blocks, grid, 1.4);
    expect(widthMm % 4).toBe(0);
    expect(heightMm % 4).toBe(0);
  });
});
