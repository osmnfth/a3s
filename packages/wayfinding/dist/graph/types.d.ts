export type NodeKind = 'entrance' | 'corridor' | 'elevator' | 'decision_point' | 'office' | 'emergency_exit';
export interface GraphNode {
    id: string;
    kind: NodeKind;
    label?: string;
    location: {
        building: string;
        floor: number;
    };
    /** Optional id of a SignageInput already generated/curated for this node. */
    signageRef?: string;
}
export interface GraphEdge {
    from: string;
    to: string;
    /** If false, the edge is traversable in both directions. */
    directional: boolean;
    distanceMeters?: number;
    /** false marks a step-only connection (e.g. stairs) excluded from accessible routing. */
    accessible?: boolean;
    /** Human-readable direction label used when generating directional signage ("left", "straight", "up"). */
    direction?: string;
}
export interface PathResult {
    nodes: GraphNode[];
    edges: GraphEdge[];
    totalDistanceMeters: number;
}
export interface NeighborRef {
    node: GraphNode;
    edge: GraphEdge;
}
//# sourceMappingURL=types.d.ts.map