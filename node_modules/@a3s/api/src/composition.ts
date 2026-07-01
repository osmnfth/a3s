import { BrailleEngine, SignagePipeline, loadConfig } from '@a3s/core';
import { SvgLayoutRenderer } from '@a3s/layout';
import { ExportServiceImpl } from '@a3s/export';

/**
 * The only place in A3S where concrete implementations are instantiated and
 * injected into the pipeline. Swap any adapter (layout, export, braille)
 * without touching business logic by changing only this file.
 */
export function createPipeline(configDir?: string): SignagePipeline {
  const config = loadConfig(configDir);
  return new SignagePipeline({
    config,
    brailleEngine: new BrailleEngine(),
    layoutRenderer: new SvgLayoutRenderer(),
    exportService: new ExportServiceImpl()
  });
}
