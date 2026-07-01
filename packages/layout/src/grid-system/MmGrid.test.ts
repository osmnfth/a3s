import { describe, it, expect } from 'vitest';
import { MmGrid } from './MmGrid';
import type { LayoutConfig } from '@a3s/core';

const config: LayoutConfig = {
  unit: 'mm',
  grid: 4,
  margins: { top: 12, right: 12, bottom: 12, left: 12 },
  brailleOffsetFromTextMm: 6,
  brailleLineHeightMm: 10,
  minWidthMm: 150,
  minHeightMm: 100,
  signTemplates: {}
};

describe('MmGrid', () => {
  const grid = new MmGrid(config);

  it('snaps to the nearest multiple of the grid size (4mm)', () => {
    expect(grid.snap(13)).toBe(16);
    expect(grid.snap(16)).toBe(16);
    expect(grid.snap(1)).toBe(4);
  });

  it('never snaps below grid size', () => {
    expect(grid.snap(0.1)).toBe(4);
  });

  it('contentOriginX equals left margin', () => {
    expect(grid.contentOriginX()).toBe(12);
  });

  it('contentOriginY equals top margin', () => {
    expect(grid.contentOriginY()).toBe(12);
  });

  it('minDimensions snaps to grid', () => {
    const { widthMm, heightMm } = grid.minDimensions();
    expect(widthMm % 4).toBe(0);
    expect(heightMm % 4).toBe(0);
    expect(widthMm).toBeGreaterThanOrEqual(150);
    expect(heightMm).toBeGreaterThanOrEqual(100);
  });

  it('exposes brailleOffsetFromTextMm', () => {
    expect(grid.brailleOffsetFromTextMm).toBe(6);
  });
});
