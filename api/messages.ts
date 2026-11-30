import fs from 'node:fs';
import path from 'node:path';
import type { ServerResponse } from 'node:http';
import {
  getAdminSecret,
  getBearerToken,
  getWritableStoreDir,
  sendJson,
  verifyAuthToken,
  type VercelRequest,
} from './_lib/helpers';

export default async function handler(req: VercelRequest, res: ServerResponse) {
  if (req.method !== 'GET') {
    sendJson(res, 405, { ok: false, message: 'Method not allowed' });
    return;
  }

  const token = getBearerToken(req);
  if (!verifyAuthToken(token, getAdminSecret())) {
    sendJson(res, 401, { ok: false, message: 'Unauthorized.' });
    return;
  }

  const msgFile = path.join(getWritableStoreDir(), 'messages.json');
  const messages = fs.existsSync(msgFile) ? JSON.parse(fs.readFileSync(msgFile, 'utf8')) : [];
  sendJson(res, 200, { ok: true, messages });
}
