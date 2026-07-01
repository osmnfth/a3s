"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildExportBundle = buildExportBundle;
/** Bundles signage + Braille + typography + layout metadata into one CMS/database-ready JSON object. */
function buildExportBundle(plan, context) {
    return {
        signage: context.signage,
        braille: context.braille,
        typography: context.typography,
        layoutMetadata: {
            signId: plan.signId,
            widthMm: plan.widthMm,
            heightMm: plan.heightMm,
            grid: plan.grid,
            slots: plan.slots,
            theme: plan.theme
        }
    };
}
//# sourceMappingURL=buildExportBundle.js.map