import type { BrailleConfig, BrailleResult } from '../types';

export interface BrailleTranslator {
  readonly engineName: BrailleResult['engine'];
  translate(text: string, languageCode: string, config: BrailleConfig): Promise<BrailleResult>;
}

export class BrailleEngineError extends Error {
  override readonly cause?: unknown;
  constructor(message: string, cause?: unknown) {
    super(message);
    this.name = 'BrailleEngineError';
    this.cause = cause;
  }
}
