import type { FontCategory, Importance } from './domain';
export interface ViewingDistanceBand {
    id: string;
    maxDistanceMeters: number;
    capHeightMm: number;
    minFontSizePt: number;
}
export interface TypographyRules {
    viewingDistanceBands: ViewingDistanceBand[];
    scaleFactor: number;
    importanceWeight: Record<Importance, number>;
    fontWeightRules: {
        primaryLabel: string;
        secondaryLabel: string;
        minWeightForLowContrastBackground: string;
    };
    fontCategories: Record<FontCategory, {
        role: string;
        fallbackStack: string[];
        decorative: boolean;
    }>;
    alignment: Record<string, string>;
    lineSpacingFactor: number;
    letterSpacingEm: number;
}
export interface AccessibilityRules {
    label: {
        maxLength: number;
    };
    abbreviations: {
        approved: string[];
        ambiguousPattern: string;
    };
    contrast: {
        minRatioNormalText: number;
        minRatioLargeText: number;
        largeTextMinPt: number;
    };
    languageNormalization: Record<string, string>;
}
export interface ColorRolesConfig {
    defaultTheme: Record<string, string>;
}
export interface BrailleConfig {
    encoding: 'utf-8';
    forceUppercase: boolean;
    tablePrefix: string;
    displayTable: string;
    languageTables: Record<string, string>;
    fallback: {
        enabled: boolean;
        engine: 'mock';
    };
}
export interface LayoutConfig {
    unit: 'mm';
    grid: number;
    margins: {
        top: number;
        right: number;
        bottom: number;
        left: number;
    };
    brailleOffsetFromTextMm: number;
    brailleLineHeightMm: number;
    minWidthMm: number;
    minHeightMm: number;
    signTemplates: Record<string, string[]>;
}
export interface A3SConfig {
    typography: TypographyRules;
    accessibility: AccessibilityRules;
    colorRoles: ColorRolesConfig;
    braille: BrailleConfig;
    layout: LayoutConfig;
}
//# sourceMappingURL=config.d.ts.map