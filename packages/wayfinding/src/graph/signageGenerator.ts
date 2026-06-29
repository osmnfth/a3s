import type { SignageInput } from '@a3s/core';
import type { BuildingGraph } from './BuildingGraph';

export interface SignageGenerationOptions {
  language?: string;
  braille?: boolean;
}

const DEFAULT_DIRECTION_LABEL = 'ahead';

/**
 * Derives a directional SignageInput from a node's neighbors — the "generate
 * signage automatically from building structure" requirement. The result
 * still flows through the normal validation/Braille/layout pipeline; this
 * only produces the structured input, it doesn't render anything itself.
 */
export function generateSignageForNode(
  graph: BuildingGraph,
  nodeId: string,
  options: SignageGenerationOptions = {}
): SignageInput {
  const node = graph.getNode(nodeId);
  if (!node) {
    throw new Error(`Cannot generate signage: node "${nodeId}" does not exist in the graph.`);
  }

  const destinations = graph.neighbors(nodeId).map(({ node: neighbor, edge }) => ({
    label: neighbor.label ?? neighbor.id,
    direction: edge.direction ?? DEFAULT_DIRECTION_LABEL
  }));

  return {
    id: `wayfinding-${node.id}`,
    type: 'directional',
    label: node.label ?? node.id,
    language: options.language ?? 'el',
    braille: options.braille ?? true,
    location: { building: node.location.building, floor: node.location.floor },
    destinations
  };
}
