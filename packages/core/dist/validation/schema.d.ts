import { z } from 'zod';
export declare const signTypeSchema: z.ZodEnum<["room_sign", "directional", "corridor", "multi_language"]>;
export declare const signageInputSchema: z.ZodObject<{
    id: z.ZodString;
    type: z.ZodEnum<["room_sign", "directional", "corridor", "multi_language"]>;
    label: z.ZodString;
    language: z.ZodString;
    braille: z.ZodBoolean;
    location: z.ZodObject<{
        building: z.ZodString;
        floor: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        building: string;
        floor: number;
    }, {
        building: string;
        floor: number;
    }>;
    style: z.ZodOptional<z.ZodObject<{
        importance: z.ZodOptional<z.ZodEnum<["low", "medium", "high"]>>;
    }, "strip", z.ZodTypeAny, {
        importance?: "low" | "medium" | "high" | undefined;
    }, {
        importance?: "low" | "medium" | "high" | undefined;
    }>>;
    secondaryLabels: z.ZodOptional<z.ZodArray<z.ZodObject<{
        language: z.ZodString;
        label: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        label: string;
        language: string;
    }, {
        label: string;
        language: string;
    }>, "many">>;
    destinations: z.ZodOptional<z.ZodArray<z.ZodObject<{
        label: z.ZodString;
        direction: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        label: string;
        direction: string;
    }, {
        label: string;
        direction: string;
    }>, "many">>;
    viewingDistanceMeters: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    braille: boolean;
    id: string;
    type: "room_sign" | "directional" | "corridor" | "multi_language";
    label: string;
    language: string;
    location: {
        building: string;
        floor: number;
    };
    style?: {
        importance?: "low" | "medium" | "high" | undefined;
    } | undefined;
    secondaryLabels?: {
        label: string;
        language: string;
    }[] | undefined;
    destinations?: {
        label: string;
        direction: string;
    }[] | undefined;
    viewingDistanceMeters?: number | undefined;
}, {
    braille: boolean;
    id: string;
    type: "room_sign" | "directional" | "corridor" | "multi_language";
    label: string;
    language: string;
    location: {
        building: string;
        floor: number;
    };
    style?: {
        importance?: "low" | "medium" | "high" | undefined;
    } | undefined;
    secondaryLabels?: {
        label: string;
        language: string;
    }[] | undefined;
    destinations?: {
        label: string;
        direction: string;
    }[] | undefined;
    viewingDistanceMeters?: number | undefined;
}>;
export type SignageInputSchema = z.infer<typeof signageInputSchema>;
//# sourceMappingURL=schema.d.ts.map