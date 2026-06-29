import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import type {
  A3SConfig,
  AccessibilityRules,
  BrailleConfig,
  ColorRolesConfig,
  LayoutConfig,
  TypographyRules
} from '../types';

function readJson<T>(filePath: string): T {
  let raw: string;
  try {
    raw = readFileSync(filePath, 'utf-8');
  } catch (cause) {
    throw new Error(`Could not read A3S config file at "${filePath}".`, { cause });
  }
  try {
    return JSON.parse(raw) as T;
  } catch (cause) {
    throw new Error(`Config file "${filePath}" is not valid JSON.`, { cause });
  }
}

/**
 * Resolves the repository's top-level /config directory relative to this
 * package's compiled output, so consumers don't need to know the on-disk
 * layout. Always overridable by passing an explicit `configDir`.
 */
export function resolveDefaultConfigDir(): string {
  return resolve(__dirname, '..', '..', '..', '..', 'config');
}

export function loadConfig(configDir: string = resolveDefaultConfigDir()): A3SConfig {
  const typography = readJson<TypographyRules>(join(configDir, 'typography-rules.json'));
  const accessibility = readJson<AccessibilityRules>(join(configDir, 'accessibility-rules.json'));
  const colorRoles = readJson<ColorRolesConfig>(join(configDir, 'color-roles.json'));
  const braille = readJson<BrailleConfig>(join(configDir, 'braille.json'));
  const layout = readJson<LayoutConfig>(join(configDir, 'layout.json'));

  for (const [name, value] of Object.entries({ typography, accessibility, colorRoles, braille, layout })) {
    if (!value || typeof value !== 'object') {
      throw new Error(`Config section "${name}" in "${configDir}" did not parse to an object.`);
    }
  }

  return { typography, accessibility, colorRoles, braille, layout };
}
