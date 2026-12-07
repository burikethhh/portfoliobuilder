import net from 'node:net';

function canBind(port, host) {
  return new Promise((resolve) => {
    const tester = net.createServer();
    tester.unref();

    tester.once('error', (err) => {
      if (err && (err.code === 'EAFNOSUPPORT' || err.code === 'EADDRNOTAVAIL')) {
        resolve(true);
      } else {
        resolve(false);
      }
    });

    tester.once('listening', () => {
      tester.close(() => resolve(true));
    });

    try {
      tester.listen({ port, host, exclusive: true });
    } catch {
      resolve(false);
    }
  });
}

export async function isPortAvailable(port) {
  const num = Number(port);
  if (!Number.isInteger(num) || num < 1 || num > 65535) {
    return false;
  }
  const v4Ok = await canBind(num, '0.0.0.0');
  if (!v4Ok) return false;
  return canBind(num, '::');
}

export async function findAvailablePort(startPort = 3001, maxAttempts = 50) {
  const base = Number(startPort) || 3001;
  for (let i = 0; i < maxAttempts; i++) {
    const candidate = base + i;
    if (candidate > 65535) break;
    if (await isPortAvailable(candidate)) {
      return candidate;
    }
  }
  throw new Error(
    `No available port found in range ${base}-${Math.min(65535, base + maxAttempts - 1)}`
  );
}
