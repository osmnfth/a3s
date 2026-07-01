/**
 * Sanitizes raw signage label text: trims, strips control characters, and
 * normalizes to Unicode NFC. Never changes letter case — case mutation must
 * be an explicit, separately-configured step (e.g. a Braille adapter option).
 */
export declare function sanitizeLabel(raw: string): string;
//# sourceMappingURL=sanitize.d.ts.map