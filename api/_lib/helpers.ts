import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';

export type VercelRequest = IncomingMessage & {
  body?: unknown;
  query?: Record<string, string | string[]>;
};

export function sendJson(res: ServerResponse, status: number, payload: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

export async function parseJsonBody(req: VercelRequest, maxBytes = 15 * 1024 * 1024): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === 'object') {
    return req.body as Record<string, unknown>;
  }
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body) as Record<string, unknown>;
    } catch {
      return {};
    }
  }

  return new Promise((resolve, reject) => {
    let raw = '';
    let received = 0;
    req.on('data', (chunk: Buffer) => {
      received += chunk.length;
      if (received > maxBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      raw += chunk.toString('utf8');
    });
    req.on('end', () => {
      if (!raw) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw) as Record<string, unknown>);
      } catch {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

export function getAdminSecret(): string {
  return process.env.ADMIN_PASSPHRASE || 'nebula-commander-2026';
}

export function createAuthToken(secret: string): string {
  const issuedAt = Date.now().toString();
  const sig = crypto.createHmac('sha256', secret).update(`nebula-owner:${issuedAt}`).digest('hex');
  return `${issuedAt}.${sig}`;
}

export function verifyAuthToken(token: string | undefined, secret: string): boolean {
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

export function getBearerToken(req: IncomingMessage): string | undefined {
  const auth = req.headers.authorization || '';
  return auth.startsWith('Bearer ') ? auth.slice(7) : undefined;
}

/**
 * Returns a writable directory on both Vercel Serverless (/tmp) and local environments.
 */
export function getWritableStoreDir(): string {
  const dir = path.join(os.tmpdir(), 'nebula-portfolio-store');
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  return dir;
}
