import type { BuildingGraph, NeighborOptions } from './BuildingGraph';
import type { PathResult } from './types';
/**
 * Plain-array-based Dijkstra — building wayfinding graphs are small (tens to
 * low hundreds of nodes), so a binary-heap priority queue isn't warranted.
 */
export declare function shortestPath(graph: BuildingGraph, fromId: string, toId: string, options?: NeighborOptions): PathResult | null;
//# sourceMappingURL=pathfinding.d.ts.map