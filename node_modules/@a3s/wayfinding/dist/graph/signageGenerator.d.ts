import type { SignageInput } from '@a3s/core';
import type { BuildingGraph } from './BuildingGraph';
export interface SignageGenerationOptions {
    language?: string;
    braille?: boolean;
}
/**
 * Derives a directional SignageInput from a node's neighbors — the "generate
 * signage automatically from building structure" requirement. The result
 * still flows through the normal validation/Braille/layout pipeline; this
 * only produces the structured input, it doesn't render anything itself.
 */
export declare function generateSignageForNode(graph: BuildingGraph, nodeId: string, options?: SignageGenerationOptions): SignageInput;
//# sourceMappingURL=signageGenerator.d.ts.map