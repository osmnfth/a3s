"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const BuildingGraph_1 = require("./BuildingGraph");
const pathfinding_1 = require("./pathfinding");
function buildTestGraph() {
    const graph = new BuildingGraph_1.BuildingGraph();
    graph
        .addNode({ id: 'entrance', kind: 'entrance', location: { building: 'A', floor: 0 } })
        .addNode({ id: 'corridor1', kind: 'corridor', location: { building: 'A', floor: 1 } })
        .addNode({ id: 'elevator', kind: 'elevator', location: { building: 'A', floor: 1 } })
        .addNode({ id: 'office', kind: 'office', label: 'Γραφείο Πρύτανη', location: { building: 'A', floor: 2 } })
        .addEdge({ from: 'entrance', to: 'corridor1', directional: false, distanceMeters: 10 })
        .addEdge({ from: 'corridor1', to: 'elevator', directional: false, distanceMeters: 5 })
        .addEdge({ from: 'elevator', to: 'office', directional: false, distanceMeters: 3, accessible: true });
    return graph;
}
(0, vitest_1.describe)('shortestPath', () => {
    (0, vitest_1.it)('finds the correct path from entrance to office', () => {
        const graph = buildTestGraph();
        const result = (0, pathfinding_1.shortestPath)(graph, 'entrance', 'office');
        (0, vitest_1.expect)(result).not.toBeNull();
        (0, vitest_1.expect)(result.nodes.map((n) => n.id)).toEqual(['entrance', 'corridor1', 'elevator', 'office']);
        (0, vitest_1.expect)(result.totalDistanceMeters).toBe(18);
    });
    (0, vitest_1.it)('returns null for a disconnected node', () => {
        const graph = buildTestGraph();
        graph.addNode({ id: 'isolated', kind: 'emergency_exit', location: { building: 'A', floor: 0 } });
        (0, vitest_1.expect)((0, pathfinding_1.shortestPath)(graph, 'entrance', 'isolated')).toBeNull();
    });
    (0, vitest_1.it)('returns a path of one node when from === to', () => {
        const graph = buildTestGraph();
        const result = (0, pathfinding_1.shortestPath)(graph, 'entrance', 'entrance');
        (0, vitest_1.expect)(result).not.toBeNull();
        (0, vitest_1.expect)(result.nodes).toHaveLength(1);
        (0, vitest_1.expect)(result.totalDistanceMeters).toBe(0);
    });
    (0, vitest_1.it)('respects accessibleOnly filter', () => {
        const graph = new BuildingGraph_1.BuildingGraph();
        graph
            .addNode({ id: 'a', kind: 'entrance', location: { building: 'A', floor: 0 } })
            .addNode({ id: 'b', kind: 'office', location: { building: 'A', floor: 0 } })
            .addEdge({ from: 'a', to: 'b', directional: false, distanceMeters: 5, accessible: false });
        const result = (0, pathfinding_1.shortestPath)(graph, 'a', 'b', { accessibleOnly: true });
        (0, vitest_1.expect)(result).toBeNull();
    });
});
(0, vitest_1.describe)('signageGenerator', () => {
    (0, vitest_1.it)('generates a directional SignageInput from a graph node', async () => {
        const { generateSignageForNode } = await Promise.resolve().then(() => __importStar(require('./signageGenerator')));
        const graph = buildTestGraph();
        const input = generateSignageForNode(graph, 'corridor1');
        (0, vitest_1.expect)(input.id).toBe('wayfinding-corridor1');
        (0, vitest_1.expect)(input.type).toBe('directional');
        (0, vitest_1.expect)(input.braille).toBe(true);
        (0, vitest_1.expect)(input.destinations?.length).toBeGreaterThan(0);
    });
});
//# sourceMappingURL=pathfinding.test.js.map