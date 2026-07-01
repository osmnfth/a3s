import type { LayoutConfig } from '@a3s/core';

/**
 * All physical layout math happens in millimeters here — no pixels in core
 * layout logic. Pixel conversion (if ever needed for a raster preview) is a
 * presentation-layer concern, not this module's.
 */
export class MmGrid {
  constructor(private readonly config: LayoutConfig) {}

  get unitSizeMm(): number {
    return this.config.grid;
  }

  snap(valueMm: number): number {
    const grid = this.config.grid;
    return Math.ceil(valueMm / grid) * grid;
  }

  get margins() {
    return this.config.margins;
  }

  get brailleOffsetFromTextMm(): number {
    return this.config.brailleOffsetFromTextMm;
  }

  get brailleLineHeightMm(): number {
    return this.config.brailleLineHeightMm;
  }

  contentWidth(totalWidthMm: number): number {
    return totalWidthMm - this.margins.left - this.margins.right;
  }

  contentOriginX(): number {
    return this.margins.left;
  }

  contentOriginY(): number {
    return this.margins.top;
  }

  minDimensions(): { widthMm: number; heightMm: number } {
    return { widthMm: this.snap(this.config.minWidthMm), heightMm: this.snap(this.config.minHeightMm) };
  }
}
