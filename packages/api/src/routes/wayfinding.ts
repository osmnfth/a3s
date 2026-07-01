import { Router } from 'express';
import type { SignagePipeline } from '@a3s/core';
import { BuildingGraph, generateSignageForNode, shortestPath } from '@a3s/wayfinding';

const graphs = new Map<string, BuildingGraph>();

export function wayfindingRouter(pipeline: SignagePipeline): Router {
  const router = Router();

  router.post('/graph', (req, res) => {
    try {
      const graph = BuildingGraph.fromJSON(req.body);
      const id = req.body.id as string ?? `graph-${Date.now()}`;
      graphs.set(id, graph);
      res.json({ id, nodeCount: graph.allNodes.length, edgeCount: graph.allEdges.length });
    } catch (err) {
      res.status(400).json({ error: err instanceof Error ? err.message : String(err) });
    }
  });

  router.get('/route', (req, res) => {
    const { graphId, from, to, accessibleOnly } = req.query as Record<string, string>;
    const graph = graphs.get(graphId);
    if (!graph) { res.status(404).json({ error: `Graph "${graphId}" not found.` }); return; }

    const result = shortestPath(graph, from, to, { accessibleOnly: accessibleOnly === 'true' });
    if (!result) { res.status(404).json({ error: `No path from "${from}" to "${to}".` }); return; }

    res.json(result);
  });

  router.post('/signage/:graphId/:nodeId', async (req, res, next) => {
    try {
      const graph = graphs.get(req.params.graphId);
      if (!graph) { res.status(404).json({ error: `Graph "${req.params.graphId}" not found.` }); return; }

      const input = generateSignageForNode(graph, req.params.nodeId);
      const outcome = await pipeline.generate(input);

      if (!outcome.ok) { res.status(422).json({ errors: outcome.issues }); return; }
      res.json(outcome.result);
    } catch (err) {
      next(err);
    }
  });

  return router;
}
