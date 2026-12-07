import 'dotenv/config';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { findAvailablePort } from '../server/portUtils.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const args = new Set(process.argv.slice(2));
const hasSavedTunnel =
  fs.existsSync(path.join(rootDir, 'data', 'cloudflared', 'config.yml')) ||
  Boolean(String(process.env.CLOUDFLARE_TUNNEL_TOKEN || '').trim());
const useTunnel = !args.has('--no-tunnel') && (args.has('--tunnel') || hasSavedTunnel);
const noStart = args.has('--no-start');

const preferredPort = Number(process.env.HOST_PORT || process.env.PORT || 3001);
const hostPort = await findAvailablePort(preferredPort, 50);

if (hostPort !== preferredPort) {
  console.log(
    `[docker-up] Host port ${preferredPort} is occupied -> mapping Docker container keth-portfolio-api to http://localhost:${hostPort}`
  );
} else {
  console.log(`[docker-up] Mapping Docker container keth-portfolio-api to http://localhost:${hostPort}`);
}

const composeArgs = [
  'compose',
  ...(useTunnel ? ['--profile', 'tunnel'] : []),
  'up',
  ...(noStart ? ['--no-start'] : ['-d']),
  '--build',
  ...(useTunnel ? [] : ['api'])
];

const proc = spawn('docker', composeArgs, {
  cwd: rootDir,
  stdio: 'inherit',
  env: { ...process.env, HOST_PORT: String(hostPort) }
});

proc.on('exit', (code) => {
  process.exit(code ?? 0);
});
