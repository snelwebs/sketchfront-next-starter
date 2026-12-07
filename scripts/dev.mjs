import { spawn } from 'node:child_process';
import { unwatchFile, watchFile } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { templateConfigPath } from './template-selection.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const require = createRequire(import.meta.url);
const args = [require.resolve('next/dist/bin/next'), 'dev', ...process.argv.slice(2)];

let server;
let debounce;
let restarting = false;
let reloaded = false;
let stopping = false;

function start() {
  server = spawn(process.execPath, args, { cwd: root, stdio: 'inherit' });
  server.once('error', (error) => {
    console.error(error.message);
    stop(1);
  });
  server.once('close', (code) => {
    server = undefined;
    if (stopping) return;
    if (restarting) {
      restarting = false;
      start();
    } else if (reloaded && code) {
      console.error('Next.js could not start. Save sketchfront.template.json to retry.');
    } else {
      stop(code ?? 1);
    }
  });
}

function stop(code, signal) {
  if (stopping) return;
  stopping = true;
  clearTimeout(debounce);
  unwatchFile(templateConfigPath, scheduleReload);
  process.exitCode = code;
  if (signal && server && !restarting) server.kill(signal);
}

function scheduleReload(current, previous) {
  // A missing file produces an initial callback with two empty stats.
  if (!current.nlink && !previous.nlink) return;
  clearTimeout(debounce);
  debounce = setTimeout(() => {
    if (restarting || stopping) return;
    reloaded = true;
    console.log('Reloading Next.js after a change to sketchfront.template.json.');
    if (server) {
      restarting = true;
      server.kill('SIGTERM');
    } else {
      start();
    }
  }, 150);
}

// Poll the path so creating, deleting or replacing the file all trigger a reload.
watchFile(templateConfigPath, { interval: 250 }, scheduleReload);
process.on('SIGINT', () => stop(130, 'SIGINT'));
process.on('SIGTERM', () => stop(143, 'SIGTERM'));
start();
