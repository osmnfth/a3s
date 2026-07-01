"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SignagePipeline = void 0;
const validation_1 = require("../validation");
const braille_engine_1 = require("../braille-engine");
const rules_engine_1 = require("../rules-engine");
const defaults_1 = require("./defaults");
/**
 * Composition-root-agnostic orchestrator: validate -> braille -> typography
 * -> layout -> compliance -> export. Depends only on core ports/types, so it
 * can run with any LayoutRenderer/ExportService implementation injected by
 * the caller (the api package wires in the real layout/export packages).
 */
class SignagePipeline {
    deps;
    constructor(deps) {
        this.deps = deps;
    }
    async generate(input, options = {}) {
        const { config } = this.deps;
        const { value: signage, issues } = (0, validation_1.validateSignage)(input, config.accessibility);
        if (!signage) {
            return { ok: false, issues };
        }
        if (!signage.validation.passed) {
            return { ok: false, issues: signage.validation.issues };
        }
        const distanceMeters = signage.viewingDistanceMeters ?? defaults_1.DEFAULT_VIEWING_DISTANCE_METERS_BY_TYPE[signage.type];
        const importance = signage.style?.importance ?? 'medium';
        const typography = (0, rules_engine_1.resolveTypographyPlan)({ distanceMeters, importance, signType: signage.type, role: 'primary' }, config.typography);
        const brailleEngine = this.deps.brailleEngine ?? new braille_engine_1.BrailleEngine();
        const braille = signage.braille
            ? await brailleEngine.translate(signage.normalizedLabel, signage.normalizedLanguage, config.braille)
            : undefined;
        const theme = (0, rules_engine_1.resolveTheme)(config.colorRoles, options.theme);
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
    async generateBatch(inputs, options = {}) {
        return Promise.all(inputs.map((input) => this.generate(input, options)));
    }
    buildComplianceReport(typography, theme, normalizedLabel, distanceMeters) {
        const { config } = this.deps;
        const ratio = (0, rules_engine_1.contrastRatio)(theme.textPrimary, theme.background);
        const { pass: contrastPass } = (0, rules_engine_1.checkContrastAA)(ratio, typography.fontSizePt, config.accessibility);
        const band = (0, rules_engine_1.resolveViewingDistanceBand)(distanceMeters, config.typography);
        const minFontSizePass = typography.fontSizePt >= band.minFontSizePt;
        const labelLengthPass = normalizedLabel.length <= config.accessibility.label.maxLength;
        const issues = [];
        if (!contrastPass)
            issues.push(`Text/background contrast ratio ${ratio.toFixed(2)} is below the WCAG AA minimum.`);
        if (!minFontSizePass)
            issues.push(`Resolved font size ${typography.fontSizePt.toFixed(1)}pt is below the minimum for the ${band.id} viewing-distance band.`);
        if (!labelLengthPass)
            issues.push('Label exceeds the configured maximum length.');
        return { contrastPass, minFontSizePass, labelLengthPass, issues };
    }
}
exports.SignagePipeline = SignagePipeline;
//# sourceMappingURL=SignagePipeline.js.map