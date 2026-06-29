import type { BrailleConfig, BrailleResult } from '../types';

export interface BrailleTranslator {
  readonly engineName: BrailleResult['engine'];
  translate(text: string, languageCode: string, config: BrailleConfig): Promise<BrailleResult>;
}

export class BrailleEngineError extends Error {
  constructor(message: string, readonly cause?: unknown) {
    super(message);
    this.name = 'BrailleEngineError';
  }
}
