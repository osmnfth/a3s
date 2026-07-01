import { describe, it, expect } from 'vitest';
import { BrailleEngine } from './BrailleEngine';
import { MockBrailleAdapter } from './MockBrailleAdapter';
import { BrailleEngineError } from './BrailleTranslator';
import type { BrailleConfig } from '../types';

const config: BrailleConfig = {
  encoding: 'utf-8',
  forceUppercase: false,
  tablePrefix: 'tables/',
  displayTable: 'unicode.dis',
  languageTables: { el: 'el.ctb', en: 'en-us-g2.ctb' },
  fallback: { enabled: true, engine: 'mock' }
};

describe('MockBrailleAdapter', () => {
  const adapter = new MockBrailleAdapter();

  it('always reports engine as mock', async () => {
    const result = await adapter.translate('hello', 'en', config);
    expect(result.engine).toBe('mock');
  });

  it('includes a non-compliant placeholder warning', async () => {
    const result = await adapter.translate('hello', 'en', config);
    expect(result.warnings.some((w) => w.includes('non-compliant'))).toBe(true);
  });

  it('maps Latin letters deterministically', async () => {
    const r1 = await adapter.translate('abc', 'en', config);
    const r2 = await adapter.translate('abc', 'en', config);
    expect(r1.unicodeBraille).toBe(r2.unicodeBraille);
  });

  it('emits an unsupported-character warning for Greek text', async () => {
    const result = await adapter.translate('αβγ', 'el', config);
    expect(result.warnings.some((w) => w.includes('unsupported') || w.includes('filler'))).toBe(true);
  });
});

describe('BrailleEngine fallback', () => {
  it('falls back to mock when the primary adapter throws', async () => {
    const alwaysThrows = {
      engineName: 'liblouis-wasm' as const,
      translate: async () => { throw new BrailleEngineError('WASM unavailable (test)'); }
    };

    const engine = new BrailleEngine(alwaysThrows, new MockBrailleAdapter());
    const result = await engine.translate('hello', 'en', config);

    expect(result.engine).toBe('mock');
    expect(result.warnings.some((w) => w.includes('WASM unavailable'))).toBe(true);
  });

  it('re-throws when fallback is disabled', async () => {
    const noFallbackConfig: BrailleConfig = { ...config, fallback: { enabled: false, engine: 'mock' } };
    const alwaysThrows = {
      engineName: 'liblouis-wasm' as const,
      translate: async () => { throw new BrailleEngineError('WASM unavailable'); }
    };

    const engine = new BrailleEngine(alwaysThrows, new MockBrailleAdapter());
    await expect(engine.translate('hello', 'en', noFallbackConfig)).rejects.toThrow('WASM unavailable');
  });
});
