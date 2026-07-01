"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExportServiceImpl = void 0;
const pdf_1 = require("./pdf");
const json_1 = require("./json");
/**
 * Concrete implementation of core's ExportService port. svg is returned as
 * the pre-serialized string already in SignLayoutPlan.svg; pdf is generated
 * via pdfkit; json is the CMS-ready metadata bundle.
 */
class ExportServiceImpl {
    async exportAll(plan, formats, context) {
        const bundle = {};
        if (formats.includes('svg')) {
            bundle.svg = plan.svg;
        }
        if (formats.includes('json')) {
            bundle.json = (0, json_1.buildExportBundle)(plan, context);
        }
        if (formats.includes('pdf')) {
            bundle.pdf = await (0, pdf_1.renderSignPdf)(plan);
        }
        return bundle;
    }
}
exports.ExportServiceImpl = ExportServiceImpl;
//# sourceMappingURL=ExportServiceImpl.js.map