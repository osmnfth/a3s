import type { SignType } from '../types';
/**
 * Fallback viewing distance (meters) used when a SignageInput doesn't supply
 * `viewingDistanceMeters` explicitly. Room/multi-language signs are read at
 * close range (next to a door); directional/corridor signs are designed to
 * be legible from further down a hallway.
 */
export declare const DEFAULT_VIEWING_DISTANCE_METERS_BY_TYPE: Record<SignType, number>;
//# sourceMappingURL=defaults.d.ts.map