import type { SignType } from '../types';

/**
 * Fallback viewing distance (meters) used when a SignageInput doesn't supply
 * `viewingDistanceMeters` explicitly. Room/multi-language signs are read at
 * close range (next to a door); directional/corridor signs are designed to
 * be legible from further down a hallway.
 */
export const DEFAULT_VIEWING_DISTANCE_METERS_BY_TYPE: Record<SignType, number> = {
  room_sign: 1.5,
  multi_language: 1.5,
  directional: 6,
  corridor: 6
};
