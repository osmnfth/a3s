import type { ExportBundle, ExportContext, ExportFormat, ExportService, SignLayoutPlan } from '@a3s/core';
/**
 * Concrete implementation of core's ExportService port. svg is returned as
 * the pre-serialized string already in SignLayoutPlan.svg; pdf is generated
 * via pdfkit; json is the CMS-ready metadata bundle.
 */
export declare class ExportServiceImpl implements ExportService {
    exportAll(plan: SignLayoutPlan, formats: ExportFormat[], context: ExportContext): Promise<ExportBundle>;
}
//# sourceMappingURL=ExportServiceImpl.d.ts.map