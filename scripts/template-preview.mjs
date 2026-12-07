import { spawn } from 'node:child_process';
import { mkdirSync, renameSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { writePreviewSnapshot } from './template-preview-content.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const require = createRequire(import.meta.url);
const ports = { default: 3100, accounting: 3101, consulting: 3102, 'financial-advisory': 3103, 'yoga-studio': 3104 };
const [name, ...options] = process.argv.slice(2);
if (!Object.hasOwn(ports, name)) {
  console.error(`Usage: npm run template:preview -- <${Object.keys(ports).join('|')}> [--build | Next.js dev options]`);
  process.exit(1);
}

const build = options[0] === '--build';
const previewId = `preview-${name}`;
const snapshot = process.env.SKETCHFRONT_SNAPSHOT || '.template-previews/sample';
if (!process.env.SKETCHFRONT_SNAPSHOT) {
  const write = (file, data) => {
    const target = path.join(root, snapshot, file);
    mkdirSync(path.dirname(target), { recursive: true });
    const temporary = `${target}.${process.pid}.tmp`;
    writeFileSync(temporary, JSON.stringify(data));
    renameSync(temporary, target);
  };
  writePreviewSnapshot(write);
}

const args = build
  ? [require.resolve('next/dist/bin/next'), 'build', ...options.slice(1)]
  : [fileURLToPath(new URL('./dev.mjs', import.meta.url)), '--hostname', '127.0.0.1', '--port', String(ports[name]), ...options];
const child = spawn(process.execPath, args, {
  cwd: root,
  env: {
    ...process.env,
    SKETCHFRONT_TEMPLATE: name === 'default' ? name : `./templates/${name}`,
    SKETCHFRONT_PREVIEW_ID: previewId,
    SKETCHFRONT_SNAPSHOT: snapshot,
  },
  stdio: 'inherit',
});
for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, () => child.kill(signal));
child.on('exit', (code) => { process.exitCode = code ?? 1; });
