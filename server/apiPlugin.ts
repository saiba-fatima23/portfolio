import type { Plugin, ViteDevServer, PreviewServer } from 'vite';
import { loadEnv } from 'vite';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';

const DATA_DIR = path.resolve(process.cwd(), 'server', 'data');
const PORTFOLIO_FILE = path.join(DATA_DIR, 'portfolio.json');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readJsonBody(req: IncomingMessage, maxBytes = 15 * 1024 * 1024): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    let body = '';
    let received = 0;
    req.on('data', (chunk: Buffer) => {
      received += chunk.length;
      if (received > maxBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      body += chunk.toString('utf8');
    });
    req.on('end', () => {
      if (!body) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(body) as Record<string, unknown>);
      } catch {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res: ServerResponse, status: number, payload: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

function createAuthToken(secret: string): string {
  const issuedAt = Date.now().toString();
  const sig = crypto.createHmac('sha256', secret).update(`nebula-owner:${issuedAt}`).digest('hex');
  return `${issuedAt}.${sig}`;
}

function verifyAuthToken(token: string | undefined, secret: string): boolean {
  if (!token) return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [issuedAt, sig] = parts;
  const ts = Number(issuedAt);
  if (!Number.isFinite(ts) || Date.now() - ts > 1000 * 60 * 60 * 24 * 7) return false;
  const expected = crypto.createHmac('sha256', secret).update(`nebula-owner:${issuedAt}`).digest('hex');
  try {
    return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
  } catch {
    return false;
  }
}

export function nebulaApiPlugin(mode: string): Plugin {
  const env = loadEnv(mode, process.cwd(), '');

  const getAdminSecret = () => env.ADMIN_PASSPHRASE || process.env.ADMIN_PASSPHRASE || 'nebula-commander-2026';
  const getGeminiKey = () => env.GEMINI_API_KEY || process.env.GEMINI_API_KEY || '';
  const getOpenAIKey = () => env.OPENAI_API_KEY || process.env.OPENAI_API_KEY || '';
  const getResendKey = () => env.RESEND_API_KEY || process.env.RESEND_API_KEY || '';
  const getWebhookUrl = () => env.CONTACT_WEBHOOK_URL || process.env.CONTACT_WEBHOOK_URL || '';
  const getContactEmail = () =>
    env.CONTACT_TO_EMAIL || process.env.CONTACT_TO_EMAIL || 'nadia.almansoor@nebula-ai.dev';

  const attachMiddleware = (server: ViteDevServer | PreviewServer) => {
    server.middlewares.use(async (req, res, next) => {
      const url = req.url?.split('?')[0] || '';
      if (!url.startsWith('/api/')) {
        next();
        return;
      }

      try {
        // 1. Avatar API Integration Status
        if (url === '/api/avatar/status' && req.method === 'GET') {
          const geminiReady = Boolean(getGeminiKey().trim());
          const openaiReady = Boolean(getOpenAIKey().trim());
          sendJson(res, 200, {
            ok: true,
            configured: geminiReady || openaiReady,
            activeProvider: geminiReady ? 'Google Gemini Multimodal Image API' : openaiReady ? 'OpenAI Image API' : null,
            instructions:
              geminiReady || openaiReady
                ? 'Live server-side AI image generation provider connected.'
                : 'Set GEMINI_API_KEY or OPENAI_API_KEY in a root .env file and restart Vite to enable live neural photo-to-anime generation via /api/avatar/generate.',
          });
          return;
        }

        // 2. Real Server-Side Anime Avatar Generation Endpoint
        if (url === '/api/avatar/generate' && req.method === 'POST') {
          const geminiKey = getGeminiKey().trim();
          const openaiKey = getOpenAIKey().trim();

          const body = await readJsonBody(req);
          const referenceImageBase64 = typeof body.referenceImageBase64 === 'string' ? body.referenceImageBase64 : '';
          const outfit = String(body.outfit || 'AI Research Blazer');
          const hijabStyle = String(body.hijabStyle || 'none');
          const maskStyle = String(body.maskStyle || 'none');
          const expression = String(body.expression || 'confident');
          const pose = String(body.pose || 'three-quarter');
          const characterNotes = String(body.characterNotes || '');

          const hijabInstruction =
            hijabStyle !== 'none'
              ? `Wearing an elegant ${hijabStyle} hijab styled professionally with subtle cosmic lavender/silver trim.`
              : 'Hair styled cleanly and naturally matching the reference portrait.';
          const maskInstruction =
            maskStyle !== 'none'
              ? `Wearing a sleek ${maskStyle} face mask with refined futuristic detailing.`
              : 'No face mask; full clear facial expression visible.';

          const prompt = [
            'Create a high-end, studio-quality modern anime portrait of a female Computer Science & AI engineer.',
            'Preserve the recognizable facial appearance, eye shape, eyebrow arch, and warm skin tone from the provided reference photograph.',
            hijabInstruction,
            maskInstruction,
            `Outfit: ${outfit}.`,
            `Expression: ${expression}, intelligent, approachable, and poised.`,
            `Pose: ${pose} framing against a deep space #090B20 and electric lavender #A78BFA cosmic halo backdrop.`,
            'Art direction: Makoto Shinkai & Kyoto Animation inspired crisp cel-shading, luminous eyes, refined clean linework, luxurious sci-fi portfolio portrait, no text watermarks.',
            characterNotes ? `Additional styling notes: ${characterNotes}` : '',
          ]
            .filter(Boolean)
            .join(' ');

          if (!geminiKey && !openaiKey) {
            sendJson(res, 503, {
              ok: false,
              code: 'CREDENTIALS_NOT_CONFIGURED',
              message:
                'Integration Placeholder Active: Server endpoint /api/avatar/generate received your photo and parameters safely, but neither GEMINI_API_KEY nor OPENAI_API_KEY is configured in .env yet. Add your API key on the server to run cloud neural rendering, or use the Studio Parametric Anime Engine right here for immediate high-res character creation.',
              promptPreview: prompt,
            });
            return;
          }

          if (geminiKey) {
            const parts: Array<Record<string, unknown>> = [{ text: prompt }];
            if (referenceImageBase64.startsWith('data:image/')) {
              const match = referenceImageBase64.match(/^data:(image\/[a-zA-Z0-9+.-]+);base64,(.+)$/);
              if (match) {
                parts.unshift({
                  inline_data: {
                    mime_type: match[1],
                    data: match[2],
                  },
                });
              }
            }

            const geminiRes = await fetch(
              `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp-image-generation:generateContent?key=${encodeURIComponent(geminiKey)}`,
              {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  contents: [{ parts }],
                  generationConfig: { responseModalities: ['TEXT', 'IMAGE'] },
                }),
              }
            );

            if (!geminiRes.ok) {
              const errText = await geminiRes.text();
              sendJson(res, 502, {
                ok: false,
                code: 'UPSTREAM_API_ERROR',
                message: `Gemini API returned HTTP ${geminiRes.status}. Verify model access and quota.`,
                details: errText.slice(0, 300),
              });
              return;
            }

            const geminiJson = (await geminiRes.json()) as {
              candidates?: Array<{
                content?: {
                  parts?: Array<{ inlineData?: { mimeType?: string; data?: string } }>;
                };
              }>;
            };
            const imagePart = geminiJson.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data);
            if (!imagePart?.inlineData?.data) {
              sendJson(res, 502, {
                ok: false,
                code: 'NO_IMAGE_RETURNED',
                message: 'Gemini responded without an inline image payload.',
              });
              return;
            }

            const mime = imagePart.inlineData.mimeType || 'image/png';
            sendJson(res, 200, {
              ok: true,
              provider: 'gemini',
              imageDataUrl: `data:${mime};base64,${imagePart.inlineData.data}`,
            });
            return;
          }

          // OpenAI Image API branch
          const openaiRes = await fetch('https://api.openai.com/v1/images/generations', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${openaiKey}`,
            },
            body: JSON.stringify({
              model: 'dall-e-3',
              prompt,
              n: 1,
              size: '1024x1024',
              response_format: 'b64_json',
            }),
          });

          if (!openaiRes.ok) {
            const errText = await openaiRes.text();
            sendJson(res, 502, {
              ok: false,
              code: 'UPSTREAM_API_ERROR',
              message: `OpenAI API returned HTTP ${openaiRes.status}.`,
              details: errText.slice(0, 300),
            });
            return;
          }

          const openaiJson = (await openaiRes.json()) as { data?: Array<{ b64_json?: string }> };
          const b64 = openaiJson.data?.[0]?.b64_json;
          if (!b64) {
            sendJson(res, 502, {
              ok: false,
              code: 'NO_IMAGE_RETURNED',
              message: 'OpenAI API did not return image bytes.',
            });
            return;
          }

          sendJson(res, 200, {
            ok: true,
            provider: 'openai',
            imageDataUrl: `data:image/png;base64,${b64}`,
          });
          return;
        }

        // 3. Contact Submission Endpoint
        if (url === '/api/contact' && req.method === 'POST') {
          const body = await readJsonBody(req);
          const name = String(body.name || '').trim();
          const email = String(body.email || '').trim();
          const category = String(body.category || 'General Inquiry').trim();
          const subject = String(body.subject || '').trim();
          const message = String(body.message || '').trim();

          if (name.length < 2) {
            sendJson(res, 400, { ok: false, message: 'Please enter your full name (at least 2 characters).' });
            return;
          }
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            sendJson(res, 400, { ok: false, message: 'Please provide a valid email address.' });
            return;
          }
          if (subject.length < 3) {
            sendJson(res, 400, { ok: false, message: 'Please include a clear subject line.' });
            return;
          }
          if (message.length < 15) {
            sendJson(res, 400, { ok: false, message: 'Message should be at least 15 characters long.' });
            return;
          }

          ensureDataDir();
          const existing: unknown[] = fs.existsSync(MESSAGES_FILE)
            ? (JSON.parse(fs.readFileSync(MESSAGES_FILE, 'utf8')) as unknown[])
            : [];

          const transmission = {
            id: crypto.randomUUID(),
            name,
            email,
            category,
            subject,
            message,
            receivedAt: new Date().toISOString(),
          };
          existing.unshift(transmission);
          fs.writeFileSync(MESSAGES_FILE, JSON.stringify(existing.slice(0, 250), null, 2), 'utf8');

          let deliveryMode: 'resend' | 'webhook' | 'local_archive' = 'local_archive';
          const resendKey = getResendKey().trim();
          const webhookUrl = getWebhookUrl().trim();

          if (resendKey) {
            const emailRes = await fetch('https://api.resend.com/emails', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${resendKey}`,
              },
              body: JSON.stringify({
                from: 'NEBULA Portfolio <onboarding@resend.dev>',
                to: [getContactEmail()],
                reply_to: email,
                subject: `[NEBULA ${category}] ${subject}`,
                text: `From: ${name} <${email}>\nCategory: ${category}\n\n${message}`,
              }),
            });
            if (emailRes.ok) {
              deliveryMode = 'resend';
            }
          } else if (webhookUrl) {
            const hookRes = await fetch(webhookUrl, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(transmission),
            });
            if (hookRes.ok) {
              deliveryMode = 'webhook';
            }
          }

          sendJson(res, 200, {
            ok: true,
            transmissionId: transmission.id,
            deliveryMode,
            message:
              deliveryMode === 'local_archive'
                ? 'Transmission validated and archived on the NEBULA server (server/data/messages.json). Add RESEND_API_KEY or CONTACT_WEBHOOK_URL in .env to enable external email forwarding.'
                : 'Transmission delivered via live external relay and archived.',
          });
          return;
        }

        // 4. Owner Authentication for Customization Dashboard
        if (url === '/api/auth/login' && req.method === 'POST') {
          const body = await readJsonBody(req);
          const passphrase = String(body.passphrase || '');
          const expected = getAdminSecret();
          if (passphrase !== expected) {
            sendJson(res, 401, {
              ok: false,
              message: 'Invalid owner passphrase. Check ADMIN_PASSPHRASE in .env (default dev key: nebula-commander-2026).',
            });
            return;
          }
          const token = createAuthToken(expected);
          sendJson(res, 200, { ok: true, token });
          return;
        }

        if (url === '/api/auth/verify' && req.method === 'GET') {
          const authHeader = req.headers.authorization || '';
          const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : undefined;
          const valid = verifyAuthToken(token, getAdminSecret());
          sendJson(res, 200, { ok: true, authenticated: valid });
          return;
        }

        // 5. Persistent Portfolio Content Store + Inbox Viewer for Owner
        if (url === '/api/portfolio' && req.method === 'GET') {
          ensureDataDir();
          if (!fs.existsSync(PORTFOLIO_FILE)) {
            sendJson(res, 200, { ok: true, data: null });
            return;
          }
          const data = JSON.parse(fs.readFileSync(PORTFOLIO_FILE, 'utf8'));
          sendJson(res, 200, { ok: true, data });
          return;
        }

        if (url === '/api/portfolio' && req.method === 'PUT') {
          const authHeader = req.headers.authorization || '';
          const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : undefined;
          if (!verifyAuthToken(token, getAdminSecret())) {
            sendJson(res, 401, { ok: false, message: 'Unauthorized. Owner session required.' });
            return;
          }
          const body = await readJsonBody(req);
          ensureDataDir();
          fs.writeFileSync(PORTFOLIO_FILE, JSON.stringify(body.data ?? body, null, 2), 'utf8');
          sendJson(res, 200, { ok: true, savedAt: new Date().toISOString() });
          return;
        }

        if (url === '/api/messages' && req.method === 'GET') {
          const authHeader = req.headers.authorization || '';
          const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : undefined;
          if (!verifyAuthToken(token, getAdminSecret())) {
            sendJson(res, 401, { ok: false, message: 'Unauthorized.' });
            return;
          }
          ensureDataDir();
          const messages = fs.existsSync(MESSAGES_FILE)
            ? JSON.parse(fs.readFileSync(MESSAGES_FILE, 'utf8'))
            : [];
          sendJson(res, 200, { ok: true, messages });
          return;
        }

        sendJson(res, 404, { ok: false, message: `Unknown API route: ${url}` });
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Internal server error';
        sendJson(res, 500, { ok: false, message });
      }
    });
  };

  return {
    name: 'nebula-api-server',
    configureServer(server) {
      attachMiddleware(server);
    },
    configurePreviewServer(server) {
      attachMiddleware(server);
    },
  };
}
