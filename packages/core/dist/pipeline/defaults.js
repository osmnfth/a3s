"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEFAULT_VIEWING_DISTANCE_METERS_BY_TYPE = void 0;
/**
 * Fallback viewing distance (meters) used when a SignageInput doesn't supply
 * `viewingDistanceMeters` explicitly. Room/multi-language signs are read at
 * close range (next to a door); directional/corridor signs are designed to
 * be legible from further down a hallway.
 */
exports.DEFAULT_VIEWING_DISTANCE_METERS_BY_TYPE = {
    room_sign: 1.5,
    multi_language: 1.5,
    directional: 6,
    corridor: 6
};
//# sourceMappingURL=defaults.js.map