"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPipeline = createPipeline;
const core_1 = require("@a3s/core");
const layout_1 = require("@a3s/layout");
const export_1 = require("@a3s/export");
/**
 * The only place in A3S where concrete implementations are instantiated and
 * injected into the pipeline. Swap any adapter (layout, export, braille)
 * without touching business logic by changing only this file.
 */
function createPipeline(configDir) {
    const config = (0, core_1.loadConfig)(configDir);
    return new core_1.SignagePipeline({
        config,
        brailleEngine: new core_1.BrailleEngine(),
        layoutRenderer: new layout_1.SvgLayoutRenderer(),
        exportService: new export_1.ExportServiceImpl()
    });
}
//# sourceMappingURL=composition.js.map