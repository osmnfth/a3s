import type { GraphEdge, GraphNode, NeighborRef } from './types';

export interface NeighborOptions {
  accessibleOnly?: boolean;
}

export class BuildingGraph {
  private readonly nodes = new Map<string, GraphNode>();
  private readonly edges: GraphEdge[] = [];

  addNode(node: GraphNode): this {
    this.nodes.set(node.id, node);
    return this;
  }

  addEdge(edge: GraphEdge): this {
    if (!this.nodes.has(edge.from) || !this.nodes.has(edge.to)) {
      throw new Error(`Cannot add edge "${edge.from}" -> "${edge.to}": both nodes must exist first.`);
    }
    this.edges.push(edge);
    return this;
  }

  getNode(id: string): GraphNode | undefined {
    return this.nodes.get(id);
  }

  get allNodes(): GraphNode[] {
    return [...this.nodes.values()];
  }

  get allEdges(): GraphEdge[] {
    return [...this.edges];
  }

  neighbors(nodeId: string, options: NeighborOptions = {}): NeighborRef[] {
    const refs: NeighborRef[] = [];
    for (const edge of this.edges) {
      if (options.accessibleOnly && edge.accessible === false) continue;

      if (edge.from === nodeId) {
        const node = this.nodes.get(edge.to);
        if (node) refs.push({ node, edge });
      } else if (!edge.directional && edge.to === nodeId) {
        const node = this.nodes.get(edge.from);
        if (node) refs.push({ node, edge });
      }
    }
    return refs;
  }

  toJSON(): { nodes: GraphNode[]; edges: GraphEdge[] } {
    return { nodes: this.allNodes, edges: this.allEdges };
  }

  static fromJSON(data: { nodes: GraphNode[]; edges: GraphEdge[] }): BuildingGraph {
    const graph = new BuildingGraph();
    for (const node of data.nodes) graph.addNode(node);
    for (const edge of data.edges) graph.addEdge(edge);
    return graph;
  }
}
