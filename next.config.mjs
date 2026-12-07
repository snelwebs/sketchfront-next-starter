import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { selectedTemplate, templateTheme } from './scripts/template-selection.mjs';

const selection = selectedTemplate();
const source = selection?.folder ?? path.resolve('lib/templates');
const entry = path.join(source, selection ? 'template.tsx' : 'default.ts');
const styles = path.join(source, selection ? 'styles.css' : 'default.css');
const aliases = { '@sketchfront/template': entry, '@sketchfront/template-styles': styles };
const previewId = process.env.SKETCHFRONT_PREVIEW_ID;
if (previewId && !/^[a-z0-9][a-z0-9-]*$/.test(previewId)) {
  throw new Error('SKETCHFRONT_PREVIEW_ID must contain only lowercase letters, digits and hyphens.');
}

const isDevPreview = previewId?.startsWith('preview-') && process.env.NODE_ENV === 'development';
const previewTsconfig = `.template-previews/${previewId}.json`;
// Next may add generated route types to the dev tsconfig. Keep that change in the preview directory.
if (isDevPreview && !existsSync(previewTsconfig)) {
  mkdirSync(path.dirname(previewTsconfig), { recursive: true });
  writeFileSync(previewTsconfig, JSON.stringify({
    extends: '../tsconfig.json',
    include: ['../app/**/*', '../components/**/*', '../lib/**/*', '../templates/**/*', '../next-env.d.ts', `${previewId}/dev/types/**/*.ts`],
    exclude: ['../node_modules'],
  }, null, 2));
}

/**
 * A static site (out/): every web address of the website is a page built from snapshot/ at build time. No server,
 * no API routes, nothing secret in the output: the content key is only used by `npm run fetch`.
 */
const nextConfig = {
  output: isDevPreview ? undefined : 'export',
  ...(previewId ? { distDir: `.template-previews/${previewId}` } : {}),
  ...(isDevPreview ? { typescript: { tsconfigPath: previewTsconfig } } : {}),
  ...(selection ? { transpilePackages: [selection.manifest.name] } : {}),
  env: { SKETCHFRONT_TEMPLATE_THEME: JSON.stringify(templateTheme()) },
  turbopack: {
    resolveAlias: Object.fromEntries(Object.entries(aliases).map(([key, file]) => [key, `./${path.relative(process.cwd(), file)}`])),
  },
  webpack(config) {
    Object.assign(config.resolve.alias, aliases);
    return config;
  },
  // /about → out/about/index.html, so any static host serves it.
  trailingSlash: true,
  // Photos stay at their addresses (the website's CDN, Pexels, Unsplash).
  images: { unoptimized: true },
};

export default nextConfig;
