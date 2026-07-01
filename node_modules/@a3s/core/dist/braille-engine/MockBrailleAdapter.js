"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MockBrailleAdapter = void 0;
const LATIN_BRAILLE = {
    a: '⠁', b: '⠃', c: '⠉', d: '⠙', e: '⠑', f: '⠋', g: '⠛', h: '⠓', i: '⠊', j: '⠚',
    k: '⠅', l: '⠇', m: '⠍', n: '⠝', o: '⠕', p: '⠏', q: '⠟', r: '⠗', s: '⠎', t: '⠞',
    u: '⠥', v: '⠧', w: '⠺', x: '⠭', y: '⠽', z: '⠵',
    '0': '⠴', '1': '⠂', '2': '⠆', '3': '⠒', '4': '⠲', '5': '⠢', '6': '⠖', '7': '⠶', '8': '⠦', '9': '⠔',
    ' ': '⠀'
};
const UNSUPPORTED_CHAR_CELL = '⠿';
/**
 * Deterministic, non-compliant placeholder translator. It is NOT a real
 * Braille transcription engine — it only covers Latin letters/digits and
 * marks every other character (including Greek) with a filler cell. Used
 * only as a last-resort fallback when the real Liblouis adapter fails, and
 * always reports itself as `engine: 'mock'` with a warning so callers never
 * mistake it for compliant output.
 */
class MockBrailleAdapter {
    engineName = 'mock';
    async translate(text, languageCode, config) {
        let unsupportedCount = 0;
        const cells = [];
        for (const char of text.toLowerCase()) {
            const cell = LATIN_BRAILLE[char];
            if (cell) {
                cells.push(cell);
            }
            else {
                cells.push(UNSUPPORTED_CHAR_CELL);
                unsupportedCount += 1;
            }
        }
        const warnings = [
            'Mock Braille engine in use: output is a non-compliant placeholder, not certified Braille.'
        ];
        if (unsupportedCount > 0) {
            warnings.push(`${unsupportedCount} character(s) had no mock mapping and were rendered as a filler cell.`);
        }
        return {
            unicodeBraille: cells.join(''),
            table: config.languageTables[languageCode] ?? 'unmapped',
            encoding: 'utf-8',
            engine: 'mock',
            warnings
        };
    }
}
exports.MockBrailleAdapter = MockBrailleAdapter;
//# sourceMappingURL=MockBrailleAdapter.js.map