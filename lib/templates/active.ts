import type { Template } from './types';
import selected from '@sketchfront/template';

export const template: Template = selected;

for (const key of Object.keys(template.sections ?? {})) {
  if (!Object.hasOwn(template.sectionContracts ?? {}, key)) {
    throw new Error(`No contract for section "${key}" in ${template.id} (docs/TEMPLATE_GUIDE.md).`);
  }
}

export const palette: Record<string, string> = JSON.parse(process.env.SKETCHFRONT_TEMPLATE_THEME ?? '{}');
