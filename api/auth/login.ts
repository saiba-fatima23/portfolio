import type { ServerResponse } from 'node:http';
import { createAuthToken, getAdminSecret, parseJsonBody, sendJson, type VercelRequest } from '../_lib/helpers';

export default async function handler(req: VercelRequest, res: ServerResponse) {
  if (req.method !== 'POST') {
    sendJson(res, 405, { ok: false, message: 'Method not allowed' });
    return;
  }

  try {
    const body = await parseJsonBody(req);
    const passphrase = String(body.passphrase || '');
    const expected = getAdminSecret();
    if (passphrase !== expected) {
      sendJson(res, 401, {
        ok: false,
        message: 'Invalid owner passphrase. Verify ADMIN_PASSPHRASE in Vercel Environment Variables.',
      });
      return;
    }
    const token = createAuthToken(expected);
    sendJson(res, 200, { ok: true, token });
  } catch (err) {
    sendJson(res, 500, { ok: false, message: err instanceof Error ? err.message : 'Auth error' });
  }
}
