import 'dotenv/config';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';

interface CachedAsset {
  raw: Buffer;
  br?: Buffer;
  gzip?: Buffer;
  contentType: string;
  etag: string;
  cacheControl: string;
}

const BRANCH_PHONES: Record<string, string> = {
  nalasopara: '917250384494',
  vasai: '918541812412',
  virar: '919031384494',
  naigaon: '919650816145',
};

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
};

const COMPRESSIBLE_EXTS = new Set([
  '.html',
  '.js',
  '.mjs',
  '.css',
  '.json',
  '.xml',
  '.txt',
  '.svg',
]);

const CSP_POLICY = [
  "default-src 'self'",
  "script-src 'self' https://maps.googleapis.com https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob: https:",
  "connect-src 'self' https://maps.googleapis.com https://www.google-analytics.com https://region1.google-analytics.com https://server.arcgisonline.com https://services.arcgisonline.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self' https://aistudio.google.com https://*.ai.studio https://*.google.com https://*.googleusercontent.com https://*.run.app https://*.usercontent.goog",
].join('; ');

function getCacheControlForUrl(urlPath: string): string {
  if (urlPath.startsWith('/assets/') && !urlPath.startsWith('/assets/aistudio/')) {
    return 'public, max-age=31536000, immutable';
  }
  if (
    urlPath.startsWith('/src/assets/') ||
    urlPath.startsWith('/assets/aistudio/') ||
    urlPath.endsWith('.webp') ||
    urlPath.endsWith('.jpg') ||
    urlPath.endsWith('.jpeg') ||
    urlPath.endsWith('.png') ||
    urlPath.endsWith('.ico')
  ) {
    return 'public, max-age=604800, stale-while-revalidate=86400';
  }
  if (urlPath === '/css-activate.js' || urlPath === '/ga-init.js') {
    return 'public, max-age=86400, stale-while-revalidate=3600';
  }
  if (urlPath.endsWith('.xml') || urlPath.endsWith('.txt')) {
    return 'public, max-age=3600, stale-while-revalidate=3600';
  }
  return 'public, max-age=0, must-revalidate';
}

function loadAssetFromDisk(
  distDir: string,
  relUrl: string,
  cache: Map<string, CachedAsset>
): CachedAsset | null {
  const cached = cache.get(relUrl);
  if (cached) return cached;

  const trimmed = relUrl.replace(/^\/+/, '');
  const resolved = path.resolve(distDir, trimmed);
  if (!resolved.startsWith(distDir + path.sep)) return null;
  if (!fs.existsSync(resolved)) return null;

  const stat = fs.statSync(resolved);
  if (!stat.isFile()) return null;

  const ext = path.extname(resolved).toLowerCase();
  if (ext === '.br' || ext === '.gz') return null;

  const raw = fs.readFileSync(resolved);
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const hash = crypto.createHash('sha1').update(raw).digest('hex').slice(0, 16);
  const etag = `"${hash}"`;

  let br: Buffer | undefined;
  let gzip: Buffer | undefined;

  if (COMPRESSIBLE_EXTS.has(ext) && raw.length >= 256) {
    const brFile = `${resolved}.br`;
    const gzFile = `${resolved}.gz`;
    if (fs.existsSync(brFile)) {
      br = fs.readFileSync(brFile);
    } else {
      br = zlib.brotliCompressSync(raw, {
        params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 6 },
      });
    }
    if (fs.existsSync(gzFile)) {
      gzip = fs.readFileSync(gzFile);
    } else {
      gzip = zlib.gzipSync(raw, { level: 7 });
    }
  }

  const asset: CachedAsset = {
    raw,
    br,
    gzip,
    contentType,
    etag,
    cacheControl: getCacheControlForUrl(relUrl),
  };

  if (cache.size > 400) {
    cache.clear();
  }
  cache.set(relUrl, asset);
  return asset;
}

function warmHotAssets(distDir: string, cache: Map<string, CachedAsset>) {
  const hotUrls = [
    '/index.html',
    '/404.html',
    '/sitemap.xml',
    '/robots.txt',
    '/css-activate.js',
    '/src/assets/images/hero_villa_mosquito_branded_1797249150387-1280w.webp',
    '/src/assets/images/hero_villa_mosquito_branded_1797249150387-800w.webp',
    '/src/assets/images/hero_villa_mosquito_branded_1797249150387-480w.webp',
    '/src/assets/images/hero_villa_mosquito_branded_1797249150387.webp',
  ];

  const assetsDir = path.join(distDir, 'assets');
  if (fs.existsSync(assetsDir)) {
    for (const entry of fs.readdirSync(assetsDir, { withFileTypes: true })) {
      if (entry.isFile() && !entry.name.endsWith('.br') && !entry.name.endsWith('.gz')) {
        hotUrls.push(`/assets/${entry.name}`);
      }
    }
  }

  for (const url of hotUrls) {
    loadAssetFromDisk(distDir, url, cache);
  }
}

function sendCachedAsset(
  req: Request,
  res: Response,
  asset: CachedAsset,
  statusCode = 200
) {
  res.status(statusCode);
  res.setHeader('Content-Type', asset.contentType);
  res.setHeader('Cache-Control', asset.cacheControl);
  res.setHeader('ETag', asset.etag);
  if (asset.br || asset.gzip) {
    res.setHeader('Vary', 'Accept-Encoding');
  }

  if (req.headers['if-none-match'] === asset.etag) {
    res.status(304).end();
    return;
  }

  const acceptEncoding = String(req.headers['accept-encoding'] || '').toLowerCase();
  if (asset.br && acceptEncoding.includes('br')) {
    res.setHeader('Content-Encoding', 'br');
    res.setHeader('Content-Length', String(asset.br.length));
    res.end(req.method === 'HEAD' ? undefined : asset.br);
    return;
  }
  if (asset.gzip && acceptEncoding.includes('gzip')) {
    res.setHeader('Content-Encoding', 'gzip');
    res.setHeader('Content-Length', String(asset.gzip.length));
    res.end(req.method === 'HEAD' ? undefined : asset.gzip);
    return;
  }

  res.setHeader('Content-Length', String(asset.raw.length));
  res.end(req.method === 'HEAD' ? undefined : asset.raw);
}

function createEnquiryRateLimiter() {
  const hits = new Map<string, { count: number; resetAt: number }>();
  const WINDOW_MS = 10 * 60 * 1000;
  const MAX_HITS = 20;

  return (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    if (hits.size > 5000) {
      hits.clear();
    }
    const existing = hits.get(ip);
    if (!existing || existing.resetAt <= now) {
      hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
      next();
      return;
    }
    if (existing.count >= MAX_HITS) {
      res.status(429).json({ ok: false, error: 'Too many requests. Please call or WhatsApp directly.' });
      return;
    }
    existing.count += 1;
    next();
  };
}

async function startServer() {
  const rootDir = process.cwd();
  const distDir = path.resolve(rootDir, 'dist');
  const isDevCommand =
    process.env.NODE_ENV === 'development' ||
    process.env.npm_lifecycle_event === 'dev';
  const isProd =
    process.env.NODE_ENV === 'production' ||
    process.env.npm_lifecycle_event === 'start' ||
    (!isDevCommand && fs.existsSync(path.join(distDir, 'index.html')));
  const port = Number(process.env.PORT) || 3000;

  const app = express();
  app.set('trust proxy', true);
  app.disable('x-powered-by');

  app.use((req, res, next) => {
    const forwardedProto = String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim();
    const rawHost = String(req.headers.host || '');
    const isLocalHost =
      rawHost.startsWith('localhost') ||
      rawHost.startsWith('127.0.0.1') ||
      rawHost.startsWith('[::1]');

    if (
      forwardedProto === 'http' &&
      !isLocalHost &&
      /^[a-zA-Z0-9.-]+(?::\d+)?$/.test(rawHost)
    ) {
      res.redirect(301, `https://${rawHost}${req.originalUrl}`);
      return;
    }

    if (req.secure || forwardedProto === 'https' || isProd) {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.setHeader('Content-Security-Policy', CSP_POLICY);
    next();
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, status: 'healthy' });
  });

  const rateLimit = createEnquiryRateLimiter();
  app.post('/api/enquiry', rateLimit, express.json({ limit: '16kb' }), (req, res) => {
    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<
      string,
      unknown
    >;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.replace(/\D/g, '') : '';
    const area = typeof body.area === 'string' ? body.area.trim() : '';
    const propertyType =
      typeof body.propertyType === 'string' ? body.propertyType.trim() : 'Residential Property';
    const service = typeof body.service === 'string' ? body.service.trim() : 'General Pest Control';
    const branchId = typeof body.branchId === 'string' ? body.branchId.trim() : 'nalasopara';
    const notes = typeof body.notes === 'string' ? body.notes.trim().slice(0, 500) : '';

    if (name.length < 2 || name.length > 80) {
      res.status(400).json({ ok: false, error: 'Please provide a valid name.' });
      return;
    }
    if (phone.length < 10 || phone.length > 13) {
      res.status(400).json({ ok: false, error: 'Please provide a valid 10-digit mobile number.' });
      return;
    }
    if (area.length < 2 || area.length > 120) {
      res.status(400).json({ ok: false, error: 'Please provide your locality name.' });
      return;
    }
    const targetPhone = BRANCH_PHONES[branchId] || BRANCH_PHONES.nalasopara;
    const referenceId = `AIO-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const msg = encodeURIComponent(
      `Hello All In One Pest Control,\nRef ID: ${referenceId}\nName: ${name}\nPhone: ${phone}\nLocality: ${area}\nProperty: ${propertyType}\nService: ${service}${notes ? `\nNotes: ${notes}` : ''}`
    );

    res.status(200).json({
      ok: true,
      referenceId,
      whatsappUrl: `https://wa.me/${targetPhone}?text=${msg}`,
    });
  });

  if (isProd) {
    const cache = new Map<string, CachedAsset>();
    warmHotAssets(distDir, cache);

    app.use((req, res, next) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        next();
        return;
      }

      let cleanPath: string;
      try {
        cleanPath = decodeURIComponent(req.path || '/');
      } catch {
        res.status(400).end('Bad Request');
        return;
      }
      if (cleanPath.includes('..') || cleanPath.includes('\0')) {
        res.status(400).end('Bad Request');
        return;
      }

      if (cleanPath === '/') {
        const homeAsset = loadAssetFromDisk(distDir, '/index.html', cache);
        if (homeAsset) {
          sendCachedAsset(req, res, homeAsset, 200);
          return;
        }
      }

      const directAsset = loadAssetFromDisk(distDir, cleanPath, cache);
      if (directAsset) {
        sendCachedAsset(req, res, directAsset, 200);
        return;
      }

      const hasFileExt = path.posix.basename(cleanPath).includes('.');
      if (!hasFileExt) {
        const withSlash = cleanPath.endsWith('/') ? cleanPath : `${cleanPath}/`;
        const routeHtml = loadAssetFromDisk(distDir, `${withSlash}index.html`, cache);
        if (routeHtml) {
          if (!cleanPath.endsWith('/')) {
            const qs = req.originalUrl.includes('?')
              ? req.originalUrl.slice(req.originalUrl.indexOf('?'))
              : '';
            res.redirect(301, `${withSlash}${qs}`);
            return;
          }
          sendCachedAsset(req, res, routeHtml, 200);
          return;
        }
      }

      const notFoundAsset =
        loadAssetFromDisk(distDir, '/404.html', cache) ||
        loadAssetFromDisk(distDir, '/index.html', cache);
      if (notFoundAsset) {
        sendCachedAsset(req, res, notFoundAsset, 404);
        return;
      }
      res.status(404).end('Not Found');
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);

    app.use(async (req, res, next) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        next();
        return;
      }
      try {
        const rawHtml = fs.readFileSync(path.resolve(rootDir, 'index.html'), 'utf-8');
        const transformed = await vite.transformIndexHtml(req.originalUrl, rawHtml);
        res.status(200).setHeader('Content-Type', 'text/html; charset=utf-8').end(transformed);
      } catch (err) {
        next(err);
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port} (${isProd ? 'production' : 'dev'})`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
