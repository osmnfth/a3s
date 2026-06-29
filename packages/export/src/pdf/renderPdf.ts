import PDFDocument from 'pdfkit';
import SVGtoPDF from 'svg-to-pdfkit';
import type { SignLayoutPlan } from '@a3s/core';
import { mmToPt } from './mmToPt';

/** Renders one sign to a single-page, print-ready PDF sized from its mm dimensions. */
export function renderSignPdf(plan: SignLayoutPlan): Promise<Buffer> {
  const widthPt = mmToPt(plan.widthMm);
  const heightPt = mmToPt(plan.heightMm);
  const doc = new PDFDocument({ size: [widthPt, heightPt], margin: 0 });

  const chunks: Buffer[] = [];
  doc.on('data', (chunk: Buffer) => chunks.push(chunk));
  const done = new Promise<Buffer>((resolve, reject) => {
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);
  });

  SVGtoPDF(doc, plan.svg, 0, 0, { width: widthPt, height: heightPt, preserveAspectRatio: 'none' });
  doc.end();

  return done;
}

/** Renders a batch of signs to one multi-page PDF, one sign per page. */
export function renderSignsPdfBatch(plans: SignLayoutPlan[]): Promise<Buffer> {
  if (plans.length === 0) {
    throw new Error('renderSignsPdfBatch requires at least one SignLayoutPlan.');
  }

  const first = plans[0];
  const doc = new PDFDocument({ size: [mmToPt(first.widthMm), mmToPt(first.heightMm)], margin: 0 });

  const chunks: Buffer[] = [];
  doc.on('data', (chunk: Buffer) => chunks.push(chunk));
  const done = new Promise<Buffer>((resolve, reject) => {
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);
  });

  plans.forEach((plan, index) => {
    const widthPt = mmToPt(plan.widthMm);
    const heightPt = mmToPt(plan.heightMm);
    if (index > 0) {
      doc.addPage({ size: [widthPt, heightPt], margin: 0 });
    }
    SVGtoPDF(doc, plan.svg, 0, 0, { width: widthPt, height: heightPt, preserveAspectRatio: 'none' });
  });

  doc.end();
  return done;
}
