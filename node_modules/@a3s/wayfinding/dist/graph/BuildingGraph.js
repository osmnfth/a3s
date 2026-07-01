"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BuildingGraph = void 0;
class BuildingGraph {
    nodes = new Map();
    edges = [];
    addNode(node) {
        this.nodes.set(node.id, node);
        return this;
    }
    addEdge(edge) {
        if (!this.nodes.has(edge.from) || !this.nodes.has(edge.to)) {
            throw new Error(`Cannot add edge "${edge.from}" -> "${edge.to}": both nodes must exist first.`);
        }
        this.edges.push(edge);
        return this;
    }
    getNode(id) {
        return this.nodes.get(id);
    }
    get allNodes() {
        return [...this.nodes.values()];
    }
    get allEdges() {
        return [...this.edges];
    }
    neighbors(nodeId, options = {}) {
        const refs = [];
        for (const edge of this.edges) {
            if (options.accessibleOnly && edge.accessible === false)
                continue;
            if (edge.from === nodeId) {
                const node = this.nodes.get(edge.to);
                if (node)
                    refs.push({ node, edge });
            }
            else if (!edge.directional && edge.to === nodeId) {
                const node = this.nodes.get(edge.from);
                if (node)
                    refs.push({ node, edge });
            }
        }
        return refs;
    }
    toJSON() {
        return { nodes: this.allNodes, edges: this.allEdges };
    }
    static fromJSON(data) {
        const graph = new BuildingGraph();
        for (const node of data.nodes)
            graph.addNode(node);
        for (const edge of data.edges)
            graph.addEdge(edge);
        return graph;
    }
}
exports.BuildingGraph = BuildingGraph;
//# sourceMappingURL=BuildingGraph.js.map