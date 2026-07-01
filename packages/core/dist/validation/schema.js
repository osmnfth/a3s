"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.signageInputSchema = exports.signTypeSchema = void 0;
const zod_1 = require("zod");
exports.signTypeSchema = zod_1.z.enum(['room_sign', 'directional', 'corridor', 'multi_language']);
exports.signageInputSchema = zod_1.z.object({
    id: zod_1.z.string().min(1),
    type: exports.signTypeSchema,
    label: zod_1.z.string().min(1),
    language: zod_1.z.string().min(2),
    braille: zod_1.z.boolean(),
    location: zod_1.z.object({
        building: zod_1.z.string().min(1),
        floor: zod_1.z.number().int()
    }),
    style: zod_1.z
        .object({
        importance: zod_1.z.enum(['low', 'medium', 'high']).optional()
    })
        .optional(),
    secondaryLabels: zod_1.z
        .array(zod_1.z.object({
        language: zod_1.z.string().min(2),
        label: zod_1.z.string().min(1)
    }))
        .optional(),
    destinations: zod_1.z
        .array(zod_1.z.object({
        label: zod_1.z.string().min(1),
        direction: zod_1.z.string().min(1)
    }))
        .optional(),
    viewingDistanceMeters: zod_1.z.number().positive().optional()
});
//# sourceMappingURL=schema.js.map