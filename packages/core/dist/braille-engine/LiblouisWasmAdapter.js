"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.LiblouisWasmAdapter = void 0;
const BrailleTranslator_1 = require("./BrailleTranslator");
let liblouisModulePromise = null;
function loadLiblouis() {
    if (!liblouisModulePromise) {
        liblouisModulePromise = Promise.resolve().then(() => __importStar(require('liblouis'))).then((mod) => (mod.default ?? mod))
            .catch((cause) => {
            liblouisModulePromise = null;
            throw new BrailleTranslator_1.BrailleEngineError('Failed to load the liblouis WASM module.', cause);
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
class LiblouisWasmAdapter {
    engineName = 'liblouis-wasm';
    async translate(text, languageCode, config) {
        const table = config.languageTables[languageCode];
        if (!table) {
            throw new BrailleTranslator_1.BrailleEngineError(`No Liblouis table configured for language "${languageCode}".`);
        }
        const liblouis = await loadLiblouis();
        const tableList = `${config.tablePrefix}${config.displayTable},${config.tablePrefix}${table}`;
        const inputText = config.forceUppercase ? text.toUpperCase() : text;
        let unicodeBraille;
        try {
            unicodeBraille = liblouis.translateString(tableList, inputText);
        }
        catch (cause) {
            throw new BrailleTranslator_1.BrailleEngineError(`Liblouis failed to translate text using table "${table}".`, cause);
        }
        if (unicodeBraille == null) {
            throw new BrailleTranslator_1.BrailleEngineError(`Liblouis returned null for table "${table}" — the table file may not be accessible at "${tableList}".`);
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
exports.LiblouisWasmAdapter = LiblouisWasmAdapter;
//# sourceMappingURL=LiblouisWasmAdapter.js.map