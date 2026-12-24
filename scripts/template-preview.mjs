import { spawn } from 'node:child_process';
import { mkdirSync, renameSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { writePreviewSnapshot } from './template-preview-content.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const require = createRequire(import.meta.url);
const ports = { default: 3100, accounting: 3101, consulting: 3102, 'financial-advisory': 3103, 'yoga-studio': 3104, 'training-education': 3105, saas: 3107 };
const [name, ...options] = process.argv.slice(2);
if (!Object.hasOwn(ports, name)) {
  console.error(`Usage: npm run template:preview -- <${Object.keys(ports).join('|')}> [--build | Next.js dev options]`);
  process.exit(1);
}

const gallery = name === 'training-education' && options.includes('--layouts');
if (gallery) options.splice(options.indexOf('--layouts'), 1);
const build = options[0] === '--build';
const previewId = gallery ? 'preview-training-layouts' : `preview-${name}`;
const snapshot = gallery ? '.template-previews/training-layouts' : process.env.SKETCHFRONT_SNAPSHOT || (name === 'saas' ? '.template-previews/saas-sample' : '.template-previews/sample');
if (gallery || !process.env.SKETCHFRONT_SNAPSHOT) {
  const write = (file, data) => {
    const target = path.join(root, snapshot, file);
    mkdirSync(path.dirname(target), { recursive: true });
    const temporary = `${target}.${process.pid}.tmp`;
    writeFileSync(temporary, JSON.stringify(data));
    renameSync(temporary, target);
  };
  if (gallery) {
    const { writeTrainingLayouts } = await import('./training-layout-preview.mjs');
    writeTrainingLayouts(write);
  } else if (name === 'saas') {
    const { writeSaasPreview } = await import('./saas-preview.mjs');
    writeSaasPreview(write);
  } else writePreviewSnapshot(write);
}

const args = build
  ? [require.resolve('next/dist/bin/next'), 'build', ...options.slice(1)]
  : [fileURLToPath(new URL('./dev.mjs', import.meta.url)), '--hostname', '127.0.0.1', '--port', String(ports[name]), ...options];
const child = spawn(process.execPath, args, {
  cwd: root,
  env: {
    ...process.env,
    // Gallery forms are visual samples. Prevent submissions to a configured CMS.
    ...(gallery ? { SKETCHFRONT_API: 'about:blank', SKETCHFRONT_SITE: '' } : {}),
    SKETCHFRONT_TEMPLATE: name === 'default' ? name : `./templates/${name}`,
    SKETCHFRONT_PREVIEW_ID: previewId,
    SKETCHFRONT_SNAPSHOT: snapshot,
  },
  stdio: 'inherit',
});
for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, () => child.kill(signal));
child.on('exit', (code) => { process.exitCode = code ?? 1; });
