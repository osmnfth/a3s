"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.shortestPath = shortestPath;
const DEFAULT_EDGE_DISTANCE_METERS = 1;
/**
 * Plain-array-based Dijkstra — building wayfinding graphs are small (tens to
 * low hundreds of nodes), so a binary-heap priority queue isn't warranted.
 */
function shortestPath(graph, fromId, toId, options = {}) {
    const fromNode = graph.getNode(fromId);
    const toNode = graph.getNode(toId);
    if (!fromNode || !toNode)
        return null;
    const distances = new Map([[fromId, 0]]);
    const previous = new Map();
    const visited = new Set();
    const unvisited = new Set(graph.allNodes.map((n) => n.id));
    while (unvisited.size > 0) {
        let currentId = null;
        let currentDistance = Infinity;
        for (const id of unvisited) {
            const dist = distances.get(id) ?? Infinity;
            if (dist < currentDistance) {
                currentDistance = dist;
                currentId = id;
            }
        }
        if (currentId === null || currentDistance === Infinity)
            break;
        unvisited.delete(currentId);
        visited.add(currentId);
        if (currentId === toId)
            break;
        for (const { node: neighborNode, edge } of graph.neighbors(currentId, options)) {
            if (visited.has(neighborNode.id))
                continue;
            const candidateDistance = currentDistance + (edge.distanceMeters ?? DEFAULT_EDGE_DISTANCE_METERS);
            if (candidateDistance < (distances.get(neighborNode.id) ?? Infinity)) {
                distances.set(neighborNode.id, candidateDistance);
                previous.set(neighborNode.id, { nodeId: currentId, edge });
            }
        }
    }
    if (!previous.has(toId) && fromId !== toId)
        return null;
    const nodeIds = [toId];
    const edges = [];
    let cursor = toId;
    while (cursor !== fromId) {
        const step = previous.get(cursor);
        if (!step)
            return null;
        edges.unshift(step.edge);
        nodeIds.unshift(step.nodeId);
        cursor = step.nodeId;
    }
    return {
        nodes: nodeIds.map((id) => graph.getNode(id)),
        edges,
        totalDistanceMeters: distances.get(toId) ?? 0
    };
}
//# sourceMappingURL=pathfinding.js.map