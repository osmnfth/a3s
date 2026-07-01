"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BrailleEngineError = void 0;
class BrailleEngineError extends Error {
    cause;
    constructor(message, cause) {
        super(message);
        this.name = 'BrailleEngineError';
        this.cause = cause;
    }
}
exports.BrailleEngineError = BrailleEngineError;
//# sourceMappingURL=BrailleTranslator.js.map