import type { ExportBundle, ExportContext, ExportFormat, ExportService, SignLayoutPlan } from '@a3s/core';
import { renderSignPdf } from './pdf';
import { buildExportBundle } from './json';

/**
 * Concrete implementation of core's ExportService port. svg is returned as
 * the pre-serialized string already in SignLayoutPlan.svg; pdf is generated
 * via pdfkit; json is the CMS-ready metadata bundle.
 */
export class ExportServiceImpl implements ExportService {
  async exportAll(plan: SignLayoutPlan, formats: ExportFormat[], context: ExportContext): Promise<ExportBundle> {
    const bundle: ExportBundle = {};

    if (formats.includes('svg')) {
      bundle.svg = plan.svg;
    }

    if (formats.includes('json')) {
      bundle.json = buildExportBundle(plan, context);
    }

    if (formats.includes('pdf')) {
      bundle.pdf = await renderSignPdf(plan);
    }

    return bundle;
  }
}
