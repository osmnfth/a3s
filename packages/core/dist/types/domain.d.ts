export type SignType = 'room_sign' | 'directional' | 'corridor' | 'multi_language';
export type Importance = 'low' | 'medium' | 'high';
export interface SecondaryLabel {
    language: string;
    label: string;
}
export interface DestinationRow {
    label: string;
    direction: string;
}
export interface SignageInput {
    id: string;
    type: SignType;
    label: string;
    language: string;
    braille: boolean;
    location: {
        building: string;
        floor: number;
    };
    style?: {
        importance?: Importance;
    };
    secondaryLabels?: SecondaryLabel[];
    destinations?: DestinationRow[];
    /** Optional explicit design viewing distance; defaults by sign type when omitted. */
    viewingDistanceMeters?: number;
}
export interface ValidationIssue {
    code: string;
    message: string;
    path: string;
    severity: 'error' | 'warning';
}
export interface ValidatedSignage extends SignageInput {
    normalizedLabel: string;
    normalizedLanguage: string;
    validation: {
        passed: boolean;
        issues: ValidationIssue[];
    };
}
export interface BrailleResult {
    unicodeBraille: string;
    table: string;
    encoding: 'utf-8';
    engine: 'liblouis-wasm' | 'mock';
    warnings: string[];
}
export type FontCategory = 'sansSerifPrimary' | 'sansSerifSecondary';
export interface TypographyPlan {
    fontSizePt: number;
    capHeightMm: number;
    fontWeight: string;
    fontCategory: FontCategory;
    alignment: string;
    lineSpacingFactor: number;
    letterSpacingEm: number;
}
export type SemanticRole = 'background' | 'textPrimary' | 'textSecondary' | 'warning' | 'navigationIndicator';
export type ThemeTokens = Record<SemanticRole, string>;
export type LayoutSlotKind = 'text' | 'braille' | 'icon';
export interface LayoutSlot {
    kind: LayoutSlotKind;
    xMm: number;
    yMm: number;
    wMm: number;
    hMm: number;
    content?: string;
    role: SemanticRole;
    fontSizePt?: number;
}
export interface SignLayoutPlan {
    signId: string;
    widthMm: number;
    heightMm: number;
    grid: number;
    slots: LayoutSlot[];
    theme: ThemeTokens;
    svg: string;
}
export interface ComplianceReport {
    contrastPass: boolean;
    minFontSizePass: boolean;
    labelLengthPass: boolean;
    issues: string[];
}
export interface SignageGenerationResult {
    signage: ValidatedSignage;
    braille?: BrailleResult;
    typography: TypographyPlan;
    layout: SignLayoutPlan;
    compliance: ComplianceReport;
    export?: {
        svg?: string;
        pdf?: Buffer;
        json?: object;
    };
}
//# sourceMappingURL=domain.d.ts.map