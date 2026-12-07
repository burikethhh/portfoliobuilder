import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function copyDirRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else if (!entry.name.endsWith('.bak')) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function serveAndCopyTemplates() {
  const staticDirs = [
    { prefix: '/templates/', dir: path.resolve(__dirname, 'templates') },
    { prefix: '/templates-generated/', dir: path.resolve(__dirname, 'templates-generated') }
  ];

  return {
    name: 'serve-and-copy-templates',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const cleanUrl = (req.url || '').split('?')[0];

        if (cleanUrl === '/template-list.json') {
          const listPath = path.resolve(__dirname, 'template-list.json');
          if (fs.existsSync(listPath)) {
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.setHeader('Cache-Control', 'no-store');
            res.end(fs.readFileSync(listPath, 'utf8'));
            return;
          }
        }

        for (const { prefix, dir } of staticDirs) {
          if (cleanUrl.startsWith(prefix)) {
            const relPath = decodeURIComponent(cleanUrl.slice(prefix.length));
            const target = path.resolve(dir, relPath);
            if (!target.startsWith(dir + path.sep) && target !== dir) {
              res.statusCode = 403;
              res.end('Forbidden');
              return;
            }
            if (fs.existsSync(target) && fs.statSync(target).isFile()) {
              res.setHeader('Content-Type', 'text/html; charset=utf-8');
              res.setHeader('Cache-Control', 'no-store');
              res.end(fs.readFileSync(target, 'utf8'));
              return;
            }
          }
        }

        next();
      });
    },
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      copyDirRecursive(path.resolve(__dirname, 'templates'), path.join(distDir, 'templates'));
      const genDir = path.resolve(__dirname, 'templates-generated');
      if (fs.existsSync(genDir)) {
        copyDirRecursive(genDir, path.join(distDir, 'templates-generated'));
      }
      const listSrc = path.resolve(__dirname, 'template-list.json');
      if (fs.existsSync(listSrc)) {
        fs.copyFileSync(listSrc, path.join(distDir, 'template-list.json'));
      }
    }
  };
}

const apiPort = Number(process.env.API_PORT || process.env.PORT || 3001);

export default defineConfig({
  plugins: [serveAndCopyTemplates()],
  server: {
    port: 5173,
    strictPort: false,
    proxy: {
      '/api': {
        target: `http://127.0.0.1:${apiPort}`,
        changeOrigin: true
      },
      '/uploads': {
        target: `http://127.0.0.1:${apiPort}`,
        changeOrigin: true
      }
    }
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
        gettingStarted: path.resolve(__dirname, 'getting-started.html')
      }
    }
  }
});
