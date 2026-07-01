import { writeFileSync } from 'node:fs';
import type { SignLayoutPlan } from '@a3s/core';

export function writeSvgFile(plan: SignLayoutPlan, filePath: string): void {
  writeFileSync(filePath, plan.svg, 'utf-8');
}
