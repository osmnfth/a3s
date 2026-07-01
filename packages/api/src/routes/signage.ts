import { Router } from 'express';
import type { SignagePipeline } from '@a3s/core';

export function signageRouter(pipeline: SignagePipeline): Router {
  const router = Router();

  router.post('/', async (req, res, next) => {
    try {
      const formats = Array.isArray(req.query.formats)
        ? (req.query.formats as string[])
        : typeof req.query.formats === 'string'
        ? [req.query.formats]
        : ['svg', 'json'];

      const { theme, ...signageInput } = req.body as Record<string, unknown>;
      const outcome = await pipeline.generate(signageInput, {
        formats: formats as ('svg' | 'pdf' | 'json')[],
        theme: theme as Record<string, string> | undefined
      });

      if (!outcome.ok) {
        res.status(422).json({ errors: outcome.issues });
        return;
      }

      res.json(outcome.result);
    } catch (err) {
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
    } catch (err) {
      next(err);
    }
  });

  return router;
}
