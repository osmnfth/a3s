"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolveDefaultConfigDir = resolveDefaultConfigDir;
exports.loadConfig = loadConfig;
const node_fs_1 = require("node:fs");
const node_path_1 = require("node:path");
function readJson(filePath) {
    let raw;
    try {
        raw = (0, node_fs_1.readFileSync)(filePath, 'utf-8');
    }
    catch (cause) {
        throw new Error(`Could not read A3S config file at "${filePath}".`, { cause });
    }
    try {
        return JSON.parse(raw);
    }
    catch (cause) {
        throw new Error(`Config file "${filePath}" is not valid JSON.`, { cause });
    }
}
/**
 * Resolves the repository's top-level /config directory relative to this
 * package's compiled output, so consumers don't need to know the on-disk
 * layout. Always overridable by passing an explicit `configDir`.
 */
function resolveDefaultConfigDir() {
    return (0, node_path_1.resolve)(__dirname, '..', '..', '..', '..', 'config');
}
function loadConfig(configDir = resolveDefaultConfigDir()) {
    const typography = readJson((0, node_path_1.join)(configDir, 'typography-rules.json'));
    const accessibility = readJson((0, node_path_1.join)(configDir, 'accessibility-rules.json'));
    const colorRoles = readJson((0, node_path_1.join)(configDir, 'color-roles.json'));
    const braille = readJson((0, node_path_1.join)(configDir, 'braille.json'));
    const layout = readJson((0, node_path_1.join)(configDir, 'layout.json'));
    for (const [name, value] of Object.entries({ typography, accessibility, colorRoles, braille, layout })) {
        if (!value || typeof value !== 'object') {
            throw new Error(`Config section "${name}" in "${configDir}" did not parse to an object.`);
        }
    }
    return { typography, accessibility, colorRoles, braille, layout };
}
//# sourceMappingURL=config-loader.js.map