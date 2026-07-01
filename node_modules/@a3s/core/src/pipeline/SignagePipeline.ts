import type {
  A3SConfig,
  ComplianceReport,
  ExportFormat,
  LayoutRenderer,
  SignageGenerationResult,
  ThemeTokens,
  ValidationIssue
} from '../types';
import type { ExportService } from '../types';
import { validateSignage } from '../validation';
import { BrailleEngine } from '../braille-engine';
import { checkContrastAA, contrastRatio, resolveTheme, resolveViewingDistanceBand, resolveTypographyPlan } from '../rules-engine';
import { DEFAULT_VIEWING_DISTANCE_METERS_BY_TYPE } from './defaults';

export type PipelineOutcome =
  | { ok: true; result: SignageGenerationResult }
  | { ok: false; issues: ValidationIssue[] };

export interface SignagePipelineDeps {
  layoutRenderer: LayoutRenderer;
  config: A3SConfig;
  brailleEngine?: BrailleEngine;
  exportService?: ExportService;
}

export interface GenerateOptions {
  theme?: Partial<ThemeTokens>;
  formats?: ExportFormat[];
}

/**
 * Composition-root-agnostic orchestrator: validate -> braille -> typography
 * -> layout -> compliance -> export. Depends only on core ports/types, so it
 * can run with any LayoutRenderer/ExportService implementation injected by
 * the caller (the api package wires in the real layout/export packages).
 */
export class SignagePipeline {
  constructor(private readonly deps: SignagePipelineDeps) {}

  async generate(input: unknown, options: GenerateOptions = {}): Promise<PipelineOutcome> {
    const { config } = this.deps;
    const { value: signage, issues } = validateSignage(input, config.accessibility);

    if (!signage) {
      return { ok: false, issues };
    }
    if (!signage.validation.passed) {
      return { ok: false, issues: signage.validation.issues };
    }

    const distanceMeters = signage.viewingDistanceMeters ?? DEFAULT_VIEWING_DISTANCE_METERS_BY_TYPE[signage.type];
    const importance = signage.style?.importance ?? 'medium';

    const typography = resolveTypographyPlan(
      { distanceMeters, importance, signType: signage.type, role: 'primary' },
      config.typography
    );

    const brailleEngine = this.deps.brailleEngine ?? new BrailleEngine();
    const braille = signage.braille
      ? await brailleEngine.translate(signage.normalizedLabel, signage.normalizedLanguage, config.braille)
      : undefined;

    const theme = resolveTheme(config.colorRoles, options.theme);

    const layout = this.deps.layoutRenderer.render({
      signage,
      braille,
      typography,
      typographyRules: config.typography,
      theme,
      layoutConfig: config.layout
    });

    const compliance = this.buildComplianceReport(typography, theme, signage.normalizedLabel, distanceMeters);

    const exportBundle = this.deps.exportService
      ? await this.deps.exportService.exportAll(layout, options.formats ?? ['svg', 'json'], { signage, braille, typography })
      : undefined;

    return {
      ok: true,
      result: { signage, braille, typography, layout, compliance, export: exportBundle }
    };
  }

  async generateBatch(inputs: unknown[], options: GenerateOptions = {}): Promise<PipelineOutcome[]> {
    return Promise.all(inputs.map((input) => this.generate(input, options)));
  }

  private buildComplianceReport(
    typography: ReturnType<typeof resolveTypographyPlan>,
    theme: ThemeTokens,
    normalizedLabel: string,
    distanceMeters: number
  ): ComplianceReport {
    const { config } = this.deps;
    const ratio = contrastRatio(theme.textPrimary, theme.background);
    const { pass: contrastPass } = checkContrastAA(ratio, typography.fontSizePt, config.accessibility);

    const band = resolveViewingDistanceBand(distanceMeters, config.typography);
    const minFontSizePass = typography.fontSizePt >= band.minFontSizePt;

    const labelLengthPass = normalizedLabel.length <= config.accessibility.label.maxLength;

    const issues: string[] = [];
    if (!contrastPass) issues.push(`Text/background contrast ratio ${ratio.toFixed(2)} is below the WCAG AA minimum.`);
    if (!minFontSizePass) issues.push(`Resolved font size ${typography.fontSizePt.toFixed(1)}pt is below the minimum for the ${band.id} viewing-distance band.`);
    if (!labelLengthPass) issues.push('Label exceeds the configured maximum length.');

    return { contrastPass, minFontSizePass, labelLengthPass, issues };
  }
}
