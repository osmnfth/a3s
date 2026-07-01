"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.renderSignPdf = renderSignPdf;
exports.renderSignsPdfBatch = renderSignsPdfBatch;
const pdfkit_1 = __importDefault(require("pdfkit"));
const svg_to_pdfkit_1 = __importDefault(require("svg-to-pdfkit"));
const mmToPt_1 = require("./mmToPt");
/** Renders one sign to a single-page, print-ready PDF sized from its mm dimensions. */
function renderSignPdf(plan) {
    const widthPt = (0, mmToPt_1.mmToPt)(plan.widthMm);
    const heightPt = (0, mmToPt_1.mmToPt)(plan.heightMm);
    const doc = new pdfkit_1.default({ size: [widthPt, heightPt], margin: 0 });
    const chunks = [];
    doc.on('data', (chunk) => chunks.push(chunk));
    const done = new Promise((resolve, reject) => {
        doc.on('end', () => resolve(Buffer.concat(chunks)));
        doc.on('error', reject);
    });
    (0, svg_to_pdfkit_1.default)(doc, plan.svg, 0, 0, { width: widthPt, height: heightPt, preserveAspectRatio: 'none' });
    doc.end();
    return done;
}
/** Renders a batch of signs to one multi-page PDF, one sign per page. */
function renderSignsPdfBatch(plans) {
    if (plans.length === 0) {
        throw new Error('renderSignsPdfBatch requires at least one SignLayoutPlan.');
    }
    const first = plans[0];
    const doc = new pdfkit_1.default({ size: [(0, mmToPt_1.mmToPt)(first.widthMm), (0, mmToPt_1.mmToPt)(first.heightMm)], margin: 0 });
    const chunks = [];
    doc.on('data', (chunk) => chunks.push(chunk));
    const done = new Promise((resolve, reject) => {
        doc.on('end', () => resolve(Buffer.concat(chunks)));
        doc.on('error', reject);
    });
    plans.forEach((plan, index) => {
        const widthPt = (0, mmToPt_1.mmToPt)(plan.widthMm);
        const heightPt = (0, mmToPt_1.mmToPt)(plan.heightMm);
        if (index > 0) {
            doc.addPage({ size: [widthPt, heightPt], margin: 0 });
        }
        (0, svg_to_pdfkit_1.default)(doc, plan.svg, 0, 0, { width: widthPt, height: heightPt, preserveAspectRatio: 'none' });
    });
    doc.end();
    return done;
}
//# sourceMappingURL=renderPdf.js.map