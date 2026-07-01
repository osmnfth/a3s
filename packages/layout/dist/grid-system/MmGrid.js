"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MmGrid = void 0;
/**
 * All physical layout math happens in millimeters here — no pixels in core
 * layout logic. Pixel conversion (if ever needed for a raster preview) is a
 * presentation-layer concern, not this module's.
 */
class MmGrid {
    config;
    constructor(config) {
        this.config = config;
    }
    get unitSizeMm() {
        return this.config.grid;
    }
    snap(valueMm) {
        const grid = this.config.grid;
        return Math.ceil(valueMm / grid) * grid;
    }
    get margins() {
        return this.config.margins;
    }
    get brailleOffsetFromTextMm() {
        return this.config.brailleOffsetFromTextMm;
    }
    get brailleLineHeightMm() {
        return this.config.brailleLineHeightMm;
    }
    contentWidth(totalWidthMm) {
        return totalWidthMm - this.margins.left - this.margins.right;
    }
    contentOriginX() {
        return this.margins.left;
    }
    contentOriginY() {
        return this.margins.top;
    }
    minDimensions() {
        return { widthMm: this.snap(this.config.minWidthMm), heightMm: this.snap(this.config.minHeightMm) };
    }
}
exports.MmGrid = MmGrid;
//# sourceMappingURL=MmGrid.js.map