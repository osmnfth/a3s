"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.relativeLuminance = relativeLuminance;
exports.contrastRatio = contrastRatio;
exports.checkContrastAA = checkContrastAA;
function hexToRgb(hex) {
    const normalized = hex.replace('#', '');
    const full = normalized.length === 3
        ? normalized
            .split('')
            .map((c) => c + c)
            .join('')
        : normalized;
    const intVal = parseInt(full, 16);
    return [(intVal >> 16) & 255, (intVal >> 8) & 255, intVal & 255];
}
function channelLuminance(channel8bit) {
    const c = channel8bit / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}
/** WCAG 2.1 relative luminance for a single sRGB color. */
function relativeLuminance(hex) {
    const [r, g, b] = hexToRgb(hex);
    return 0.2126 * channelLuminance(r) + 0.7152 * channelLuminance(g) + 0.0722 * channelLuminance(b);
}
/** WCAG 2.1 contrast ratio between two sRGB colors, always >= 1. */
function contrastRatio(foregroundHex, backgroundHex) {
    const l1 = relativeLuminance(foregroundHex);
    const l2 = relativeLuminance(backgroundHex);
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    return (lighter + 0.05) / (darker + 0.05);
}
function checkContrastAA(ratio, fontSizePt, rules) {
    const isLargeText = fontSizePt >= rules.contrast.largeTextMinPt;
    const required = isLargeText ? rules.contrast.minRatioLargeText : rules.contrast.minRatioNormalText;
    return { pass: ratio >= required, required };
}
//# sourceMappingURL=contrast.js.map