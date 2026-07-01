import type { GraphEdge, GraphNode, NeighborRef } from './types';
export interface NeighborOptions {
    accessibleOnly?: boolean;
}
export declare class BuildingGraph {
    private readonly nodes;
    private readonly edges;
    addNode(node: GraphNode): this;
    addEdge(edge: GraphEdge): this;
    getNode(id: string): GraphNode | undefined;
    get allNodes(): GraphNode[];
    get allEdges(): GraphEdge[];
    neighbors(nodeId: string, options?: NeighborOptions): NeighborRef[];
    toJSON(): {
        nodes: GraphNode[];
        edges: GraphEdge[];
    };
    static fromJSON(data: {
        nodes: GraphNode[];
        edges: GraphEdge[];
    }): BuildingGraph;
}
//# sourceMappingURL=BuildingGraph.d.ts.map