import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { findAvailablePort } from '../server/portUtils.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const isWindows = process.platform === 'win32';
const viteBin = path.resolve(
  rootDir,
  'node_modules',
  '.bin',
  isWindows ? 'vite.cmd' : 'vite'
);

const preferredPort = Number(process.env.PORT || 3001);
const apiPort = await findAvailablePort(preferredPort);
if (apiPort !== preferredPort) {
  console.log(`[dev] Port ${preferredPort} is occupied; using available API port ${apiPort}.`);
}

const serverProc = spawn(process.execPath, [path.resolve(rootDir, 'server', 'index.js')], {
  cwd: rootDir,
  stdio: 'inherit',
  env: { ...process.env, PORT: String(apiPort) }
});

const viteProc = spawn(viteBin, [], {
  cwd: rootDir,
  stdio: 'inherit',
  shell: isWindows,
  env: { ...process.env, API_PORT: String(apiPort) }
});

let shuttingDown = false;
function shutdown(code = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  if (!serverProc.killed) serverProc.kill();
  if (!viteProc.killed) viteProc.kill();
  process.exit(code);
}

serverProc.on('exit', (code) => {
  if (!shuttingDown && code !== 0) shutdown(code ?? 1);
});

viteProc.on('exit', (code) => {
  if (!shuttingDown) shutdown(code ?? 0);
});

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));
