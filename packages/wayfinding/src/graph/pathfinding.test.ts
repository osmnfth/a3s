import { describe, it, expect } from 'vitest';
import { BuildingGraph } from './BuildingGraph';
import { shortestPath } from './pathfinding';

function buildTestGraph(): BuildingGraph {
  const graph = new BuildingGraph();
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

describe('shortestPath', () => {
  it('finds the correct path from entrance to office', () => {
    const graph = buildTestGraph();
    const result = shortestPath(graph, 'entrance', 'office');
    expect(result).not.toBeNull();
    expect(result!.nodes.map((n) => n.id)).toEqual(['entrance', 'corridor1', 'elevator', 'office']);
    expect(result!.totalDistanceMeters).toBe(18);
  });

  it('returns null for a disconnected node', () => {
    const graph = buildTestGraph();
    graph.addNode({ id: 'isolated', kind: 'emergency_exit', location: { building: 'A', floor: 0 } });
    expect(shortestPath(graph, 'entrance', 'isolated')).toBeNull();
  });

  it('returns a path of one node when from === to', () => {
    const graph = buildTestGraph();
    const result = shortestPath(graph, 'entrance', 'entrance');
    expect(result).not.toBeNull();
    expect(result!.nodes).toHaveLength(1);
    expect(result!.totalDistanceMeters).toBe(0);
  });

  it('respects accessibleOnly filter', () => {
    const graph = new BuildingGraph();
    graph
      .addNode({ id: 'a', kind: 'entrance', location: { building: 'A', floor: 0 } })
      .addNode({ id: 'b', kind: 'office', location: { building: 'A', floor: 0 } })
      .addEdge({ from: 'a', to: 'b', directional: false, distanceMeters: 5, accessible: false });

    const result = shortestPath(graph, 'a', 'b', { accessibleOnly: true });
    expect(result).toBeNull();
  });
});

describe('signageGenerator', () => {
  it('generates a directional SignageInput from a graph node', async () => {
    const { generateSignageForNode } = await import('./signageGenerator');
    const graph = buildTestGraph();
    const input = generateSignageForNode(graph, 'corridor1');

    expect(input.id).toBe('wayfinding-corridor1');
    expect(input.type).toBe('directional');
    expect(input.braille).toBe(true);
    expect(input.destinations?.length).toBeGreaterThan(0);
  });
});
