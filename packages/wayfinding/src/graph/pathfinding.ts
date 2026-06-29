import type { BuildingGraph, NeighborOptions } from './BuildingGraph';
import type { GraphEdge, PathResult } from './types';

const DEFAULT_EDGE_DISTANCE_METERS = 1;

/**
 * Plain-array-based Dijkstra — building wayfinding graphs are small (tens to
 * low hundreds of nodes), so a binary-heap priority queue isn't warranted.
 */
export function shortestPath(
  graph: BuildingGraph,
  fromId: string,
  toId: string,
  options: NeighborOptions = {}
): PathResult | null {
  const fromNode = graph.getNode(fromId);
  const toNode = graph.getNode(toId);
  if (!fromNode || !toNode) return null;

  const distances = new Map<string, number>([[fromId, 0]]);
  const previous = new Map<string, { nodeId: string; edge: GraphEdge }>();
  const visited = new Set<string>();
  const unvisited = new Set(graph.allNodes.map((n) => n.id));

  while (unvisited.size > 0) {
    let currentId: string | null = null;
    let currentDistance = Infinity;
    for (const id of unvisited) {
      const dist = distances.get(id) ?? Infinity;
      if (dist < currentDistance) {
        currentDistance = dist;
        currentId = id;
      }
    }

    if (currentId === null || currentDistance === Infinity) break;
    unvisited.delete(currentId);
    visited.add(currentId);

    if (currentId === toId) break;

    for (const { node: neighborNode, edge } of graph.neighbors(currentId, options)) {
      if (visited.has(neighborNode.id)) continue;
      const candidateDistance = currentDistance + (edge.distanceMeters ?? DEFAULT_EDGE_DISTANCE_METERS);
      if (candidateDistance < (distances.get(neighborNode.id) ?? Infinity)) {
        distances.set(neighborNode.id, candidateDistance);
        previous.set(neighborNode.id, { nodeId: currentId, edge });
      }
    }
  }

  if (!previous.has(toId) && fromId !== toId) return null;

  const nodeIds: string[] = [toId];
  const edges: GraphEdge[] = [];
  let cursor = toId;
  while (cursor !== fromId) {
    const step = previous.get(cursor);
    if (!step) return null;
    edges.unshift(step.edge);
    nodeIds.unshift(step.nodeId);
    cursor = step.nodeId;
  }

  return {
    nodes: nodeIds.map((id) => graph.getNode(id)!),
    edges,
    totalDistanceMeters: distances.get(toId) ?? 0
  };
}
