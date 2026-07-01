"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sanitizeLabel = sanitizeLabel;
/**
 * Sanitizes raw signage label text: trims, strips control characters, and
 * normalizes to Unicode NFC. Never changes letter case — case mutation must
 * be an explicit, separately-configured step (e.g. a Braille adapter option).
 */
function sanitizeLabel(raw) {
    const controlCharPattern = new RegExp('[\\x00-\\x1F\\x7F]', 'g');
    return raw
        .normalize('NFC')
        .replace(controlCharPattern, '')
        .trim()
        .replace(/\s+/g, ' ');
}
//# sourceMappingURL=sanitize.js.map