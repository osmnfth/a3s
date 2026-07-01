import type { LayoutConfig } from '@a3s/core';
/**
 * All physical layout math happens in millimeters here — no pixels in core
 * layout logic. Pixel conversion (if ever needed for a raster preview) is a
 * presentation-layer concern, not this module's.
 */
export declare class MmGrid {
    private readonly config;
    constructor(config: LayoutConfig);
    get unitSizeMm(): number;
    snap(valueMm: number): number;
    get margins(): {
        top: number;
        right: number;
        bottom: number;
        left: number;
    };
    get brailleOffsetFromTextMm(): number;
    get brailleLineHeightMm(): number;
    contentWidth(totalWidthMm: number): number;
    contentOriginX(): number;
    contentOriginY(): number;
    minDimensions(): {
        widthMm: number;
        heightMm: number;
    };
}
//# sourceMappingURL=MmGrid.d.ts.map