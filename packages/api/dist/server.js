"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const express_1 = __importDefault(require("express"));
const composition_1 = require("./composition");
const signage_1 = require("./routes/signage");
const wayfinding_1 = require("./routes/wayfinding");
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
const CONFIG_DIR = process.env.A3S_CONFIG_DIR;
const pipeline = (0, composition_1.createPipeline)(CONFIG_DIR);
const app = (0, express_1.default)();
exports.app = app;
app.use(express_1.default.json({ limit: '2mb' }));
app.get('/health', (_req, res) => res.json({ status: 'ok', system: 'A3S' }));
app.use('/api/signage', (0, signage_1.signageRouter)(pipeline));
app.use('/api/wayfinding', (0, wayfinding_1.wayfindingRouter)(pipeline));
app.use((err, _req, res, _next) => {
    console.error('[A3S]', err);
    const message = err instanceof Error ? err.message : 'Internal server error';
    res.status(500).json({ error: message });
});
app.listen(PORT, () => {
    console.log(`A3S API listening on http://localhost:${PORT}`);
});
//# sourceMappingURL=server.js.map