const PT_TO_MM = 0.3528;
const AVERAGE_CHAR_WIDTH_FACTOR = 0.6;

export function ptToMm(pt: number): number {
  return pt * PT_TO_MM;
}

export function mmToPt(mm: number): number {
  return mm / PT_TO_MM;
}

/** Rough text width estimate in mm — used only for sign sizing, not glyph-accurate rendering. */
export function estimateTextWidthMm(text: string, fontSizePt: number): number {
  return text.length * ptToMm(fontSizePt) * AVERAGE_CHAR_WIDTH_FACTOR;
}

export function lineHeightMm(fontSizePt: number, lineSpacingFactor: number): number {
  return ptToMm(fontSizePt) * lineSpacingFactor;
}
