"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolveSecondaryTypography = resolveSecondaryTypography;
const core_1 = require("@a3s/core");
/**
 * Resolves the TypographyPlan for a *secondary* text role (secondary label,
 * destination row) on a sign whose primary role plan was already resolved
 * upstream by the pipeline. Reuses core's resolver so the distance/importance
 * weighting logic is never duplicated.
 */
function resolveSecondaryTypography(signage, rules) {
    const distanceMeters = signage.viewingDistanceMeters ?? core_1.DEFAULT_VIEWING_DISTANCE_METERS_BY_TYPE[signage.type];
    const importance = signage.style?.importance ?? 'medium';
    return (0, core_1.resolveTypographyPlan)({ distanceMeters, importance, signType: signage.type, role: 'secondary' }, rules);
}
//# sourceMappingURL=resolveSlotTypography.js.map