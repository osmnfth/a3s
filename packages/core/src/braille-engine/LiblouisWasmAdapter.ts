import type { BrailleConfig, BrailleResult } from '../types';
import type { BrailleTranslator } from './BrailleTranslator';
import { BrailleEngineError } from './BrailleTranslator';

interface LiblouisEasyApi {
  translateString(tableList: string, text: string): string;
}

let liblouisModulePromise: Promise<LiblouisEasyApi> | null = null;

function loadLiblouis(): Promise<LiblouisEasyApi> {
  if (!liblouisModulePromise) {
    liblouisModulePromise = import('liblouis')
      .then((mod) => ((mod as { default?: LiblouisEasyApi }).default ?? (mod as unknown as LiblouisEasyApi)))
      .catch((cause) => {
        liblouisModulePromise = null;
        throw new BrailleEngineError('Failed to load the liblouis WASM module.', cause);
      });
  }
  return liblouisModulePromise;
}

/**
 * Real Braille translator backed by the official liblouis emscripten/WASM
 * build (`liblouis` + `liblouis-build` on npm). Works cross-platform with no
 * native compilation or system-level liblouis install. Resolves the table
 * file purely from `braille.json` config — never hardcodes a language table.
 */
export class LiblouisWasmAdapter implements BrailleTranslator {
  readonly engineName = 'liblouis-wasm' as const;

  async translate(text: string, languageCode: string, config: BrailleConfig): Promise<BrailleResult> {
    const table = config.languageTables[languageCode];
    if (!table) {
      throw new BrailleEngineError(`No Liblouis table configured for language "${languageCode}".`);
    }

    const liblouis = await loadLiblouis();
    const tableList = `${config.tablePrefix}${config.displayTable},${config.tablePrefix}${table}`;
    const inputText = config.forceUppercase ? text.toUpperCase() : text;

    let unicodeBraille: string | null;
    try {
      unicodeBraille = liblouis.translateString(tableList, inputText);
    } catch (cause) {
      throw new BrailleEngineError(`Liblouis failed to translate text using table "${table}".`, cause);
    }

    if (unicodeBraille == null) {
      throw new BrailleEngineError(
        `Liblouis returned null for table "${table}" — the table file may not be accessible at "${tableList}".`
      );
    }

    return {
      unicodeBraille,
      table,
      encoding: 'utf-8',
      engine: 'liblouis-wasm',
      warnings: []
    };
  }
}
