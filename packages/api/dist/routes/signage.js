"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.signageRouter = signageRouter;
const express_1 = require("express");
function signageRouter(pipeline) {
    const router = (0, express_1.Router)();
    router.post('/', async (req, res, next) => {
        try {
            const formats = Array.isArray(req.query.formats)
                ? req.query.formats
                : typeof req.query.formats === 'string'
                    ? [req.query.formats]
                    : ['svg', 'json'];
            const outcome = await pipeline.generate(req.body, { formats: formats });
            if (!outcome.ok) {
                res.status(422).json({ errors: outcome.issues });
                return;
            }
            res.json(outcome.result);
        }
        catch (err) {
            next(err);
        }
    });
    router.post('/batch', async (req, res, next) => {
        try {
            if (!Array.isArray(req.body)) {
                res.status(400).json({ error: 'Request body must be an array of signage inputs.' });
                return;
            }
            const outcomes = await pipeline.generateBatch(req.body);
            res.json(outcomes);
        }
        catch (err) {
            next(err);
        }
    });
    return router;
}
//# sourceMappingURL=signage.js.map