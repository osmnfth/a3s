"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeSvgFile = writeSvgFile;
const node_fs_1 = require("node:fs");
function writeSvgFile(plan, filePath) {
    (0, node_fs_1.writeFileSync)(filePath, plan.svg, 'utf-8');
}
//# sourceMappingURL=writeSvgFile.js.map