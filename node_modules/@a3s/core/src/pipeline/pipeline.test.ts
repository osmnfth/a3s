import { describe, it, expect } from 'vitest';
import { SignagePipeline } from './SignagePipeline';
import { BrailleEngine, MockBrailleAdapter } from '../braille-engine';
import { loadConfig } from '../rules-engine';
import { resolve } from 'node:path';
import type { LayoutRenderer, RenderArgs, SignLayoutPlan } from '../types';

const CONFIG_DIR = resolve(__dirname, '..', '..', '..', '..', 'config');

/** Minimal stub renderer for unit tests — no layout package dependency here. */
const stubRenderer: LayoutRenderer = {
  render(args: RenderArgs): SignLayoutPlan {
    return {
      signId: args.signage.id,
      widthMm: 200, heightMm: 100, grid: 4,
      slots: [], theme: args.theme,
      svg: `<svg><text>${args.signage.normalizedLabel}</text></svg>`
    };
  }
};

describe('SignagePipeline (unit)', () => {
  const config = loadConfig(CONFIG_DIR);
  const pipeline = new SignagePipeline({
    config,
    brailleEngine: new BrailleEngine(new MockBrailleAdapter(), new MockBrailleAdapter()),
    layoutRenderer: stubRenderer
  });

  const specExample = {
    id: 'office-001',
    type: 'room_sign',
    label: 'Γραφείο Πρύτανη',
    language: 'el',
    braille: true,
    location: { building: 'A', floor: 2 },
    style: { importance: 'high' }
  };

  it('successfully processes the spec example payload', async () => {
    const outcome = await pipeline.generate(specExample);
    expect(outcome.ok).toBe(true);
    if (!outcome.ok) return;
    expect(outcome.result.signage.id).toBe('office-001');
    expect(outcome.result.braille?.engine).toBe('mock');
    expect(outcome.result.compliance.labelLengthPass).toBe(true);
  });

  it('typography.fontSizePt scales with importance=high vs low', async () => {
    const highOutcome = await pipeline.generate({ ...specExample, style: { importance: 'high' } });
    const lowOutcome = await pipeline.generate({ ...specExample, style: { importance: 'low' } });
    if (!highOutcome.ok || !lowOutcome.ok) throw new Error('pipeline failed');
    expect(highOutcome.result.typography.fontSizePt).toBeGreaterThan(lowOutcome.result.typography.fontSizePt);
  });

  it('skips Braille translation when braille: false', async () => {
    const outcome = await pipeline.generate({ ...specExample, braille: false });
    if (!outcome.ok) throw new Error('pipeline failed');
    expect(outcome.result.braille).toBeUndefined();
  });

  it('returns validation error for label longer than 40 chars', async () => {
    const outcome = await pipeline.generate({ ...specExample, label: 'Α'.repeat(41) });
    expect(outcome.ok).toBe(false);
  });

  it('returns validation error for missing required fields', async () => {
    const outcome = await pipeline.generate({ id: 'bad', label: 'Test' });
    expect(outcome.ok).toBe(false);
  });

  it('generateBatch processes multiple signs in parallel', async () => {
    const outcomes = await pipeline.generateBatch([specExample, specExample]);
    expect(outcomes).toHaveLength(2);
    expect(outcomes.every((o) => o.ok)).toBe(true);
  });
});
