import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(__dirname, 'dist');
const PORT = Number(process.env.PORT || 4173);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://www.googletagmanager.com https://www.google-analytics.com; worker-src 'self'; font-src 'self'; connect-src 'self' https://www.googletagmanager.com https://www.google-analytics.com https://analytics.google.com; frame-ancestors 'self';",
};

function sendFile(res, filePath, statusCode = 200) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const headers = {
    ...SECURITY_HEADERS,
    'Content-Type': contentType,
  };
  if (ext === '.js' || ext === '.css' || ext === '.svg' || ext === '.webp') {
    headers['Cache-Control'] = 'public, max-age=31536000, immutable';
  } else {
    headers['Cache-Control'] = 'public, max-age=300';
  }
  res.writeHead(statusCode, headers);
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer((req, res) => {
  const rawUrl = req.url || '/';
  const parsed = new URL(rawUrl, `http://localhost:${PORT}`);
  const pathname = decodeURIComponent(parsed.pathname);

  // Enforce single canonical www.caseconverted.online + trailing slash on directory routes (301 redirect)
  const host = (req.headers.host || '').toLowerCase();
  if (host === 'caseconverted.online' || host.startsWith('caseconverted.online:')) {
    res.writeHead(301, {
      Location: `https://www.caseconverted.online${pathname}${parsed.search}`,
      ...SECURITY_HEADERS,
    });
    res.end();
    return;
  }

  const hasExtension = path.extname(pathname) !== '';
  if (!hasExtension && pathname !== '/' && !pathname.endsWith('/')) {
    res.writeHead(301, {
      Location: `${pathname}/${parsed.search}`,
      ...SECURITY_HEADERS,
    });
    res.end();
    return;
  }

  // Prevent directory traversal
  const safePath = path.normalize(pathname).replace(/^(\.\.[/\\])+/, '');
  let candidate = path.join(DIST_DIR, safePath);

  if (!candidate.startsWith(DIST_DIR)) {
    res.writeHead(403, SECURITY_HEADERS);
    res.end('Forbidden');
    return;
  }

  if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
    sendFile(res, candidate, 200);
    return;
  }

  const indexHtml = path.join(candidate, 'index.html');
  if (fs.existsSync(indexHtml) && fs.statSync(indexHtml).isFile()) {
    sendFile(res, indexHtml, 200);
    return;
  }

  // Fallback to 404 or root SPA shell
  const notFoundHtml = path.join(DIST_DIR, '404.html');
  if (fs.existsSync(notFoundHtml)) {
    sendFile(res, notFoundHtml, 404);
    return;
  }
  const rootHtml = path.join(DIST_DIR, 'index.html');
  if (fs.existsSync(rootHtml)) {
    sendFile(res, rootHtml, 200);
    return;
  }

  res.writeHead(404, SECURITY_HEADERS);
  res.end('Not Found');
});

server.listen(PORT, () => {
  console.log(`Case Converted server listening on http://localhost:${PORT}/`);
});
