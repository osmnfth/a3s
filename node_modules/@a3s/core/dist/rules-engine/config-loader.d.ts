import type { A3SConfig } from '../types';
/**
 * Resolves the repository's top-level /config directory relative to this
 * package's compiled output, so consumers don't need to know the on-disk
 * layout. Always overridable by passing an explicit `configDir`.
 */
export declare function resolveDefaultConfigDir(): string;
export declare function loadConfig(configDir?: string): A3SConfig;
//# sourceMappingURL=config-loader.d.ts.map