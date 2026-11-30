import fs from 'node:fs';
import path from 'node:path';
import type { ServerResponse } from 'node:http';
import {
  getAdminSecret,
  getBearerToken,
  getWritableStoreDir,
  parseJsonBody,
  sendJson,
  verifyAuthToken,
  type VercelRequest,
} from './_lib/helpers';

export default async function handler(req: VercelRequest, res: ServerResponse) {
  const storeFile = path.join(getWritableStoreDir(), 'portfolio.json');

  if (req.method === 'GET') {
    if (!fs.existsSync(storeFile)) {
      sendJson(res, 200, { ok: true, data: null });
      return;
    }
    const data = JSON.parse(fs.readFileSync(storeFile, 'utf8'));
    sendJson(res, 200, { ok: true, data });
    return;
  }

  if (req.method === 'PUT') {
    const token = getBearerToken(req);
    if (!verifyAuthToken(token, getAdminSecret())) {
      sendJson(res, 401, { ok: false, message: 'Unauthorized. Owner session required.' });
      return;
    }
    const body = await parseJsonBody(req);
    fs.writeFileSync(storeFile, JSON.stringify(body.data ?? body, null, 2), 'utf8');
    sendJson(res, 200, { ok: true, savedAt: new Date().toISOString() });
    return;
  }

  sendJson(res, 405, { ok: false, message: 'Method not allowed' });
}
