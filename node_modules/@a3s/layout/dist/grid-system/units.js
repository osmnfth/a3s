"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ptToMm = ptToMm;
exports.mmToPt = mmToPt;
exports.estimateTextWidthMm = estimateTextWidthMm;
exports.lineHeightMm = lineHeightMm;
const PT_TO_MM = 0.3528;
const AVERAGE_CHAR_WIDTH_FACTOR = 0.6;
function ptToMm(pt) {
    return pt * PT_TO_MM;
}
function mmToPt(mm) {
    return mm / PT_TO_MM;
}
/** Rough text width estimate in mm — used only for sign sizing, not glyph-accurate rendering. */
function estimateTextWidthMm(text, fontSizePt) {
    return text.length * ptToMm(fontSizePt) * AVERAGE_CHAR_WIDTH_FACTOR;
}
function lineHeightMm(fontSizePt, lineSpacingFactor) {
    return ptToMm(fontSizePt) * lineSpacingFactor;
}
//# sourceMappingURL=units.js.map