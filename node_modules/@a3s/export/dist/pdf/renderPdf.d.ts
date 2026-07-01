import type { SignLayoutPlan } from '@a3s/core';
/** Renders one sign to a single-page, print-ready PDF sized from its mm dimensions. */
export declare function renderSignPdf(plan: SignLayoutPlan): Promise<Buffer>;
/** Renders a batch of signs to one multi-page PDF, one sign per page. */
export declare function renderSignsPdfBatch(plans: SignLayoutPlan[]): Promise<Buffer>;
//# sourceMappingURL=renderPdf.d.ts.map