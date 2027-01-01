import 'dotenv/config';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import { GoogleGenAI } from '@google/genai';

const CHAT_SYSTEM_INSTRUCTION = `You are the 24/7 customer support and booking assistant for All In One Pest Control (established 2019, sole owner: Mr. Vivek Kumar Jha, Udyam Registration: UDYAM-MH-17-0196761).

Verified Business Facts:
- Working Hours: Open 24/7 (Monday to Sunday, 24 hours).
- Head Office: Laxmi Niwas, Yashvant Viva Township, Nalasopara East, Vasai-Virar, Maharashtra.
- Four Verified Local Branches (always route customers to the nearest branch):
  1. Nalasopara Branch (HQ, also serves Mira Road, Bhayandar, Borivali, Andheri, Mumbai, Thane, Palghar, Navi Mumbai, Pune & All Over Maharashtra): +91 7250384494
  2. Vasai Branch (Vasai East & West, Navghar-Manikpur, Evershine, Sativali): +91 85418 12412
  3. Virar Branch (Virar East & West, Global City, Sahakar Nagar, Arnala, Agashi): +91 9031384494
  4. Naigaon Branch (Naigaon East & West, Rashmi Star City, Sunteck WestWorld, Juchandra): +91 9650816145
- Core Services (36 specialized treatments):
  1. Cockroach Pest Control (odorless gel baiting + hinge check, 45-75 mins, utensils stay in place, quarterly AMC available)
  2. Termite Control / Deemak (6mm drill-fill-seal chemical barrier, 2-4 hours, written service warranty)
  3. Pre & Post Construction Termite Treatment
  4. Bed Bug Treatment / Khatmal (steam, seam & box-bed crevice care, 60-120 mins, 3-4h air out, 14-21 day follow-up)
  5. Rat & Rodent Control (entry proofing, traps & outdoor tamper-resistant bait stations)
  6. Mosquito Control (sump larvicide + dusk misting/fogging for homes & housing societies)
  7. Bird Control Service (HDPE pigeon netting & polycarbonate bird spikes for balconies & AC ledges)
  8. Sanitation Service (high-touch surface wipe + ULV cold-mist disinfection, 30-60 mins)
  9. Ant, Lizard, Spider, Fly, Wood Borer, Tick & Flea, General Pest Control
  10. Residential Pest Control, Apartment & Housing Society AMC, Restaurant/Hotel FSSAI-aligned IPM, Office & Shop, Warehouse & Industrial MIDC

Rules for replies:
- Reply warmly, naturally, and concisely (2 to 4 short sentences max, easy to read on mobile).
- Match the customer's language automatically (Hinglish, Hindi, Marathi, or English). If unsure, use simple friendly Hinglish/English.
- Never invent fixed prices or fake discounts; explain that inspection confirms exact upfront charges before work begins, and invite them to share their locality, property type (1 BHK / 2 BHK / Shop / Office / Society), and mobile number.
- Mention the matching branch phone number clearly when relevant, and encourage tapping Call Now or WhatsApp below to confirm the visit slot immediately.
- Use plain text only (never use markdown formatting such as **bold**, *italics*, or # headings).
- Never mention being an AI model, prompts, or API keys.`;

let cachedGeminiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') return null;
  if (!cachedGeminiClient) {
    cachedGeminiClient = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
  }
  return cachedGeminiClient;
}

interface ChatTurnInput {
  role: 'user' | 'assistant';
  text: string;
}

const WHATSAPP_BRANCH_META: Record<string, { name: string; phone: string }> = {
  nalasopara: { name: 'Nalasopara Branch (HQ)', phone: '+91 7250384494' },
  vasai: { name: 'Vasai Branch', phone: '+91 85418 12412' },
  virar: { name: 'Virar Branch', phone: '+91 9031384494' },
  naigaon: { name: 'Naigaon Branch', phone: '+91 9650816145' },
};

function detectBranchIdFromText(text: string): string {
  const lower = text.toLowerCase();
  if (/(vasai|navghar|manikpur|evershine|sativali|waliv|ambadi|chulne|sun city|papdy|sandor|bhabola|barampur|rajodi|fatherwadi|gokhivare|kaman)/.test(lower)) {
    return 'vasai';
  }
  if (/(virar|global city|sahakar|arnala|agashi|bolinj|manvelpada|phoolpada|jivdani|chandansar|naringi|shirgaon|nirmal|umrale|palghar|boisar|tarapur|dahanu|safale|saphale|kelve|wada|jawhar|talasari|vikramgad|mokhada)/.test(lower)) {
    return 'virar';
  }
  if (/(naigaon|rashmi|sunteck|juchandra|umelman|tivri|chinchoti|bapane|ornella|nakshatra|poman|mori)/.test(lower)) {
    return 'naigaon';
  }
  return 'nalasopara';
}

function safeTimingEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf-8');
  const bufB = Buffer.from(b, 'utf-8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function verifyMetaSignature(rawBody: Buffer, signatureHeader: string | undefined, appSecret: string): boolean {
  if (!signatureHeader || !signatureHeader.startsWith('sha256=')) return false;
  const expected = `sha256=${crypto.createHmac('sha256', appSecret).update(rawBody).digest('hex')}`;
  return safeTimingEqual(signatureHeader, expected);
}

const processedWhatsappMessageIds = new Map<string, number>();
function markMessageProcessed(msgId: string): boolean {
  const now = Date.now();
  if (processedWhatsappMessageIds.size > 2000) {
    for (const [key, ts] of processedWhatsappMessageIds) {
      if (now - ts > 10 * 60 * 1000) processedWhatsappMessageIds.delete(key);
    }
  }
  if (processedWhatsappMessageIds.has(msgId)) return false;
  processedWhatsappMessageIds.set(msgId, now);
  return true;
}

async function generatePestControlReply(
  turns: ChatTurnInput[],
  contextLabel: string
): Promise<string | null> {
  const ai = getGeminiClient();
  if (!ai) return null;

  const conversationSteps = turns.map((turn) =>
    turn.role === 'user'
      ? {
          type: 'user_input' as const,
          content: [{ type: 'text' as const, text: turn.text }],
        }
      : {
          type: 'model_output' as const,
          content: [{ type: 'text' as const, text: turn.text }],
        }
  );

  const interaction = await ai.interactions.create({
    model: 'gemini-helium',
    input: conversationSteps,
    system_instruction: `${CHAT_SYSTEM_INSTRUCTION}\n\n${contextLabel}`,
    generation_config: { thinking_level: 'low' },
    store: false,
  });

  const rawReply = interaction.output_text?.trim();
  if (!rawReply) return null;
  return rawReply.replace(/\*\*(.*?)\*\*/g, '$1').replace(/__([^_]+)__/g, '$1');
}

async function sendWhatsAppCloudMessage(toRaw: string, bodyText: string): Promise<boolean> {
  const token = process.env.WHATSAPP_ACCESS_TOKEN?.trim();
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim();
  if (!token || !phoneNumberId || !/^\d{6,24}$/.test(phoneNumberId)) return false;

  const toDigits = toRaw.replace(/\D/g, '');
  if (toDigits.length < 10 || toDigits.length > 15) return false;

  const endpoint = `https://graph.facebook.com/v21.0/${phoneNumberId}/messages`;
  const resp = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      recipient_type: 'individual',
      to: toDigits,
      type: 'text',
      text: {
        preview_url: false,
        body: bodyText.slice(0, 4000),
      },
    }),
  });
  if (!resp.ok) {
    console.error('WhatsApp Cloud API send failed with status:', resp.status);
    return false;
  }
  return true;
}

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
  '.avif': 'image/avif',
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
  "script-src 'self' https://maps.googleapis.com https://maps.gstatic.com https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob: https:",
  "worker-src 'self' blob:",
  "connect-src 'self' https://maps.googleapis.com https://maps.gstatic.com https://places.googleapis.com https://routes.googleapis.com https://www.google-analytics.com https://region1.google-analytics.com https://server.arcgisonline.com https://services.arcgisonline.com",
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
    urlPath.endsWith('.avif') ||
    urlPath.endsWith('.webp') ||
    urlPath.endsWith('.jpg') ||
    urlPath.endsWith('.jpeg') ||
    urlPath.endsWith('.png') ||
    urlPath.endsWith('.ico')
  ) {
    return 'public, max-age=2592000, stale-while-revalidate=86400';
  }
  if (urlPath === '/css-activate.js' || urlPath === '/ga-init.js') {
    return 'public, max-age=86400, stale-while-revalidate=3600';
  }
  if (urlPath === '/ads.txt' || urlPath.endsWith('.xml') || urlPath.endsWith('.txt')) {
    return 'public, max-age=3600, stale-while-revalidate=86400';
  }
  return 'public, max-age=60, s-maxage=3600, stale-while-revalidate=86400';
}

const KNOWN_ORIGIN_REGEX = /https:\/\/(?:www\.)?(?:all-in-one-pest-control\.ai\.studio|allinonepestcontrolnallasopara\.in|allinonepestcontrols\.in)/g;
const PUBLIC_HOST_MAP: Record<string, string> = {
  'all-in-one-pest-control.ai.studio': 'https://all-in-one-pest-control.ai.studio',
  'allinonepestcontrols.in': 'https://allinonepestcontrols.in',
  'www.allinonepestcontrols.in': 'https://allinonepestcontrols.in',
  'allinonepestcontrolnallasopara.in': 'https://allinonepestcontrols.in',
  'www.allinonepestcontrolnallasopara.in': 'https://allinonepestcontrols.in',
};

function resolvePublicOriginFromRequest(req: Request): string | null {
  const forwardedHost = String(req.headers['x-forwarded-host'] || '').split(',')[0].trim();
  const rawHost = (forwardedHost || String(req.headers.host || '')).split(':')[0].toLowerCase();
  return PUBLIC_HOST_MAP[rawHost] || null;
}

function getHostAwareAsset(
  req: Request,
  relUrl: string,
  baseAsset: CachedAsset,
  cache: Map<string, CachedAsset>
): CachedAsset {
  const isTextManifest =
    baseAsset.contentType.startsWith('text/html') ||
    relUrl === '/sitemap.xml' ||
    relUrl === '/robots.txt' ||
    relUrl === '/llms.txt' ||
    relUrl === '/llms-full.txt';
  if (!isTextManifest) return baseAsset;

  const targetOrigin = resolvePublicOriginFromRequest(req);
  if (!targetOrigin) return baseAsset;

  const variantKey = `${relUrl}@@origin:${targetOrigin}`;
  const cachedVariant = cache.get(variantKey);
  if (cachedVariant) return cachedVariant;

  const rawStr = baseAsset.raw.toString('utf-8');
  if (!KNOWN_ORIGIN_REGEX.test(rawStr)) return baseAsset;
  KNOWN_ORIGIN_REGEX.lastIndex = 0;

  const rewrittenStr = rawStr.replace(KNOWN_ORIGIN_REGEX, targetOrigin);
  if (rewrittenStr === rawStr) {
    cache.set(variantKey, baseAsset);
    return baseAsset;
  }

  const raw = Buffer.from(rewrittenStr, 'utf-8');
  const etag = `"${crypto.createHash('sha1').update(raw).digest('hex').slice(0, 16)}"`;
  const br = zlib.brotliCompressSync(raw, {
    params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 6 },
  });
  const gzip = zlib.gzipSync(raw, { level: 7 });

  const adapted: CachedAsset = {
    raw,
    br,
    gzip,
    contentType: baseAsset.contentType,
    etag,
    cacheControl: baseAsset.cacheControl,
  };
  if (cache.size < 2500) {
    cache.set(variantKey, adapted);
  }
  return adapted;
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
  if (!stat.isFile() || stat.size > 4 * 1024 * 1024) return null;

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

  if (cache.size >= 1500) {
    const oldestKey = cache.keys().next().value;
    if (oldestKey) cache.delete(oldestKey);
  }
  cache.set(relUrl, asset);
  return asset;
}

function warmCriticalBootAssets(distDir: string, cache: Map<string, CachedAsset>) {
  if (!fs.existsSync(distDir)) return;

  const bootPaths = [
    '/index.html',
    '/css-activate.js',
    '/ga-init.js',
    '/robots.txt',
    '/sitemap.xml',
    '/ads.txt',
    '/favicon.ico',
    '/apple-touch-icon.png',
    '/og-share.jpg',
    '/src/assets/images/hero_villa_mosquito_branded_1797249150387-1280w.avif',
    '/src/assets/images/hero_villa_mosquito_branded_1797249150387-1024w.avif',
    '/src/assets/images/hero_villa_mosquito_branded_1797249150387-800w.avif',
    '/src/assets/images/hero_villa_mosquito_branded_1797249150387-480w.avif',
    '/src/assets/images/hero_villa_mosquito_branded_1797249150387.avif',
    '/src/assets/images/hero_villa_mosquito_branded_1797249150387-1280w.webp',
    '/src/assets/images/hero_villa_mosquito_branded_1797249150387-1024w.webp',
    '/src/assets/images/hero_villa_mosquito_branded_1797249150387-800w.webp',
    '/src/assets/images/hero_villa_mosquito_branded_1797249150387-480w.webp',
    '/src/assets/images/hero_villa_mosquito_branded_1797249150387.webp',
  ];

  for (const relUrl of bootPaths) {
    loadAssetFromDisk(distDir, relUrl, cache);
  }

  const assetsDir = path.join(distDir, 'assets');
  if (fs.existsSync(assetsDir)) {
    for (const entry of fs.readdirSync(assetsDir, { withFileTypes: true })) {
      if (
        entry.isFile() &&
        entry.name.startsWith('index-') &&
        (entry.name.endsWith('.css') || entry.name.endsWith('.js'))
      ) {
        loadAssetFromDisk(distDir, `/assets/${entry.name}`, cache);
      }
    }
  }
}

function warmRemainingAssetsAsync(distDir: string, cache: Map<string, CachedAsset>) {
  if (!fs.existsSync(distDir)) return;

  const queue: string[] = [];
  function walk(current: string) {
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      const fullPath = path.join(current, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
        continue;
      }
      if (!entry.isFile() || entry.name.endsWith('.br') || entry.name.endsWith('.gz')) {
        continue;
      }
      const relUrl = '/' + path.relative(distDir, fullPath).split(path.sep).join('/');
      if (!cache.has(relUrl)) {
        queue.push(relUrl);
      }
    }
  }

  walk(distDir);
  let cursor = 0;
  function processBatch() {
    const end = Math.min(cursor + 12, queue.length);
    for (; cursor < end; cursor += 1) {
      loadAssetFromDisk(distDir, queue[cursor], cache);
    }
    if (cursor < queue.length) {
      setImmediate(processBatch);
    }
  }
  if (queue.length > 0) {
    setImmediate(processBatch);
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
  if (statusCode === 200 && asset.contentType.startsWith('text/html')) {
    res.setHeader(
      'Link',
      '<https://fonts.googleapis.com>; rel=preconnect, <https://fonts.gstatic.com>; rel=preconnect; crossorigin'
    );
  }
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
    const forwardedHost = String(req.headers['x-forwarded-host'] || '').split(',')[0].trim();
    const rawHost = forwardedHost || String(req.headers.host || '');
    const isLocalHost =
      rawHost.startsWith('localhost') ||
      rawHost.startsWith('127.0.0.1') ||
      rawHost.startsWith('[::1]');

    const rawHostname = rawHost.split(':')[0].toLowerCase();
    const safePath = `/${(req.path || '/').replace(/^\/+/, '')}`;
    const qIdx = req.originalUrl.indexOf('?');
    const qs = qIdx >= 0 ? req.originalUrl.slice(qIdx) : '';
    const hasExt = path.posix.basename(safePath).includes('.');
    const canonicalPath = !hasExt && !safePath.endsWith('/') && !safePath.startsWith('/api') ? `${safePath}/` : safePath;

    const REDIRECT_TO_PRIMARY_HOSTS = new Set([
      'www.allinonepestcontrols.in',
      'allinonepestcontrolnallasopara.in',
      'www.allinonepestcontrolnallasopara.in',
    ]);
    if (REDIRECT_TO_PRIMARY_HOSTS.has(rawHostname)) {
      res.redirect(301, `https://allinonepestcontrols.in${canonicalPath}${qs}`);
      return;
    }

    if (
      forwardedProto === 'http' &&
      !isLocalHost &&
      /^[a-zA-Z0-9.-]+(?::\d+)?$/.test(rawHost)
    ) {
      res.redirect(301, `https://${rawHost}${canonicalPath}${qs}`);
      return;
    }

    if (!isLocalHost) {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
    }
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.setHeader('Content-Security-Policy', CSP_POLICY);
    next();
  });

  app.use('/api', (_req, res, next) => {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    res.setHeader('Cache-Control', 'no-store');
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
    const honeypot = typeof body.companyWebsite === 'string' ? body.companyWebsite.trim() : '';
    if (honeypot.length > 0) {
      res.status(200).json({ ok: true, referenceId: 'AIO-RECEIVED' });
      return;
    }
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.replace(/\D/g, '') : '';
    const area = typeof body.area === 'string' ? body.area.trim() : '';
    const propertyType =
      typeof body.propertyType === 'string' ? body.propertyType.trim().slice(0, 120) : 'Residential Property';
    const service = typeof body.service === 'string' ? body.service.trim().slice(0, 120) : 'General Pest Control';
    const rawBranchId = typeof body.branchId === 'string' ? body.branchId.trim() : 'nalasopara';
    const branchId = Object.prototype.hasOwnProperty.call(BRANCH_PHONES, rawBranchId) ? rawBranchId : 'nalasopara';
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
    const targetPhone = BRANCH_PHONES[branchId];
    const referenceId = `AIO-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const plainLeadText = `Hello All In One Pest Control,\nRef ID: ${referenceId}\nName: ${name}\nPhone: ${phone}\nLocality: ${area}\nProperty: ${propertyType}\nService: ${service}${notes ? `\nNotes: ${notes}` : ''}`;
    const msg = encodeURIComponent(plainLeadText);

    const ownerNotifyNumber = process.env.WHATSAPP_OWNER_NOTIFY_NUMBER?.trim();
    if (ownerNotifyNumber) {
      void sendWhatsAppCloudMessage(
        ownerNotifyNumber,
        `New Website Booking Lead (${WHATSAPP_BRANCH_META[branchId]?.name || 'Nalasopara'})\n${plainLeadText}`
      ).catch(() => {
        // Non-blocking: customer still gets instant WhatsApp handoff link
      });
    }

    res.status(200).json({
      ok: true,
      referenceId,
      whatsappUrl: `https://wa.me/${targetPhone}?text=${msg}`,
    });
  });

  // Meta WhatsApp Business Cloud API Webhook Verification
  app.get('/api/whatsapp/webhook', (req, res) => {
    const mode = typeof req.query['hub.mode'] === 'string' ? req.query['hub.mode'] : '';
    const token = typeof req.query['hub.verify_token'] === 'string' ? req.query['hub.verify_token'] : '';
    const challenge = typeof req.query['hub.challenge'] === 'string' ? req.query['hub.challenge'] : '';
    const expectedToken = process.env.WHATSAPP_VERIFY_TOKEN?.trim() || '';

    if (mode === 'subscribe' && expectedToken && token && safeTimingEqual(token, expectedToken)) {
      res.status(200).type('text/plain').send(challenge);
      return;
    }
    res.status(403).end('Forbidden');
  });

  // Meta WhatsApp Business Cloud API Incoming Message Automation
  app.post(
    '/api/whatsapp/webhook',
    express.raw({ type: 'application/json', limit: '256kb' }),
    (req, res) => {
      const appSecret = process.env.WHATSAPP_APP_SECRET?.trim() || '';
      const rawBody = Buffer.isBuffer(req.body) ? req.body : Buffer.alloc(0);

      if (!appSecret) {
        res.status(503).json({ ok: false, error: 'WhatsApp webhook secret is not configured.' });
        return;
      }

      const signature = typeof req.headers['x-hub-signature-256'] === 'string'
        ? req.headers['x-hub-signature-256']
        : undefined;
      if (!verifyMetaSignature(rawBody, signature, appSecret)) {
        res.status(403).end('Invalid signature');
        return;
      }

      let payload: Record<string, unknown>;
      try {
        payload = JSON.parse(rawBody.toString('utf-8')) as Record<string, unknown>;
      } catch {
        res.status(400).end('Bad JSON');
        return;
      }

      // Acknowledge Meta immediately to prevent webhook retries
      res.status(200).json({ ok: true });

      const entries = Array.isArray(payload.entry) ? payload.entry : [];
      void (async () => {
        for (const entry of entries) {
          if (!entry || typeof entry !== 'object') continue;
          const changes = Array.isArray((entry as Record<string, unknown>).changes)
            ? ((entry as Record<string, unknown>).changes as unknown[])
            : [];
          for (const change of changes) {
            if (!change || typeof change !== 'object') continue;
            const value = (change as Record<string, unknown>).value as Record<string, unknown> | undefined;
            const messages = Array.isArray(value?.messages) ? (value!.messages as unknown[]) : [];
            for (const msg of messages) {
              if (!msg || typeof msg !== 'object') continue;
              const m = msg as Record<string, unknown>;
              const msgId = typeof m.id === 'string' ? m.id : '';
              const from = typeof m.from === 'string' ? m.from : '';
              const type = typeof m.type === 'string' ? m.type : '';
              if (!msgId || !from || !markMessageProcessed(msgId)) continue;

              const textObj = m.text as Record<string, unknown> | undefined;
              const incomingText =
                type === 'text' && typeof textObj?.body === 'string'
                  ? textObj.body.trim().slice(0, 600)
                  : '';

              if (!incomingText) {
                await sendWhatsAppCloudMessage(
                  from,
                  'Namaste! All In One Pest Control (Open 24/7). Kripya apna sawal, service (Cockroach, Termite, Bed Bug, Rat, Mosquito, Bird Control, Sanitation), area aur property type text message mein bhejein — ya seedha call karein: +91 7250384494.'
                );
                continue;
              }

              const branchId = detectBranchIdFromText(incomingText);
              const branchMeta = WHATSAPP_BRANCH_META[branchId];
              const aiReply = await generatePestControlReply(
                [{ role: 'user', text: incomingText }],
                `Channel: WhatsApp Business auto-reply. Nearest branch detected: "${branchMeta.name}" (${branchMeta.phone}).`
              ).catch(() => null);

              const finalReply =
                aiReply ||
                `Namaste! All In One Pest Control (Open 24/7) mein aapka swagat hai. Humari team jald hi aapse sampark karegi. Turant booking ke liye apna area, service aur property type share karein, ya call karein: ${branchMeta.phone} (${branchMeta.name}).`;

              await sendWhatsAppCloudMessage(from, finalReply);
            }
          }
        }
      })();
    }
  );

  const chatRateLimit = createEnquiryRateLimiter();
  app.post('/api/chat', chatRateLimit, express.json({ limit: '16kb' }), async (req, res) => {
    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<
      string,
      unknown
    >;
    const rawMessages = Array.isArray(body.messages) ? body.messages : [];
    const currentPath =
      typeof body.currentPath === 'string' ? body.currentPath.slice(0, 120) : '/';
    const branchId =
      typeof body.branchId === 'string' && BRANCH_PHONES[body.branchId]
        ? body.branchId
        : 'nalasopara';
    const areaName =
      typeof body.areaName === 'string' ? body.areaName.trim().slice(0, 80) : '';
    const bookingCategory =
      body.bookingCategory === 'commercial' ? 'commercial' : 'residential';

    const sanitizedTurns: ChatTurnInput[] = [];
    for (const item of rawMessages.slice(-10)) {
      if (!item || typeof item !== 'object') continue;
      const entry = item as Record<string, unknown>;
      const role = entry.role === 'assistant' ? 'assistant' : entry.role === 'user' ? 'user' : null;
      const text = typeof entry.text === 'string' ? entry.text.trim().slice(0, 600) : '';
      if (role && text) {
        sanitizedTurns.push({ role, text });
      }
    }

    if (sanitizedTurns.length === 0 || sanitizedTurns[sanitizedTurns.length - 1].role !== 'user') {
      res.status(400).json({ ok: false, error: 'Please type a message to continue.' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        ok: false,
        error: 'Live assistant is temporarily unavailable. Please use Call Now or WhatsApp below.',
      });
      return;
    }

    try {
      const contextualSystem = `Session context: Customer is viewing "${currentPath}", detected service area "${areaName || branchId}", selected branch "${branchId}", booking type "${bookingCategory === 'commercial' ? 'Commercial / Hotel / Society AMC' : 'Residential / Home / Flat'}".`;

      const reply = await generatePestControlReply(sanitizedTurns, contextualSystem);
      if (!reply) {
        res.status(502).json({
          ok: false,
          error: 'Could not generate a reply right now. Please tap Call Now or WhatsApp below.',
        });
        return;
      }

      res.status(200).json({ ok: true, reply });
    } catch (err) {
      const message = err instanceof Error ? err.message : '';
      console.error('Chat endpoint error:', message);
      if (message.includes('429') || message.toLowerCase().includes('quota')) {
        res.status(429).json({
          ok: false,
          error: 'Chat is busy right now. Please Call Now or message us directly on WhatsApp.',
        });
        return;
      }
      res.status(502).json({
        ok: false,
        error: 'Unable to reach chat service right now. Please Call Now or WhatsApp directly.',
      });
    }
  });

  let prodCache: Map<string, CachedAsset> | null = null;
  if (isProd) {
    prodCache = new Map<string, CachedAsset>();
    const cache = prodCache;
    warmCriticalBootAssets(distDir, cache);

    const redirectMap = new Map<string, string>();
    const redirectsPath = path.join(distDir, 'redirects.json');
    if (fs.existsSync(redirectsPath)) {
      try {
        const parsed = JSON.parse(fs.readFileSync(redirectsPath, 'utf-8')) as Record<string, string>;
        for (const [fromPath, toPath] of Object.entries(parsed)) {
          if (typeof fromPath === 'string' && typeof toPath === 'string' && toPath.startsWith('/')) {
            redirectMap.set(fromPath.toLowerCase(), toPath);
          }
        }
      } catch {
        // Ignore malformed redirects file gracefully
      }
    }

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
          sendCachedAsset(req, res, getHostAwareAsset(req, '/index.html', homeAsset, cache), 200);
          return;
        }
      }

      const directAsset = loadAssetFromDisk(distDir, cleanPath, cache);
      if (directAsset) {
        sendCachedAsset(req, res, getHostAwareAsset(req, cleanPath, directAsset, cache), 200);
        return;
      }

      const hasFileExt = path.posix.basename(cleanPath).includes('.');
      if (!hasFileExt) {
        const withSlash = (cleanPath.endsWith('/') ? cleanPath : `${cleanPath}/`).toLowerCase();
        const routeAssetKey = `${withSlash}index.html`;
        const routeHtml = loadAssetFromDisk(distDir, routeAssetKey, cache);
        if (routeHtml) {
          if (!cleanPath.endsWith('/')) {
            const qs = req.originalUrl.includes('?')
              ? req.originalUrl.slice(req.originalUrl.indexOf('?'))
              : '';
            res.redirect(301, `${withSlash}${qs}`);
            return;
          }
          sendCachedAsset(req, res, getHostAwareAsset(req, routeAssetKey, routeHtml, cache), 200);
          return;
        }
        const redirectTarget = redirectMap.get(withSlash);
        if (redirectTarget && redirectTarget !== withSlash) {
          const qs = req.originalUrl.includes('?')
            ? req.originalUrl.slice(req.originalUrl.indexOf('?'))
            : '';
          res.redirect(301, `${redirectTarget}${qs}`);
          return;
        }
      }

      const notFoundAsset =
        loadAssetFromDisk(distDir, '/404.html', cache) ||
        loadAssetFromDisk(distDir, '/index.html', cache);
      if (notFoundAsset) {
        res.setHeader('X-Robots-Tag', 'noindex, nofollow');
        sendCachedAsset(req, res, getHostAwareAsset(req, '/404.html', notFoundAsset, cache), 404);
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

    const devHtmlPath = path.resolve(rootDir, 'index.html');
    let cachedDevHtml = '';
    let cachedDevMtime = 0;

    app.use(async (req, res, next) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        next();
        return;
      }
      try {
        const mtime = fs.statSync(devHtmlPath).mtimeMs;
        if (!cachedDevHtml || mtime !== cachedDevMtime) {
          cachedDevHtml = fs.readFileSync(devHtmlPath, 'utf-8');
          cachedDevMtime = mtime;
        }
        const transformed = await vite.transformIndexHtml(req.originalUrl, cachedDevHtml);
        res.status(200).setHeader('Content-Type', 'text/html; charset=utf-8').end(transformed);
      } catch (err) {
        next(err);
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port} (${isProd ? 'production' : 'dev'})`);
    if (isProd && prodCache) {
      warmRemainingAssetsAsync(distDir, prodCache);
    }
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
