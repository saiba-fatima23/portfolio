import type { ServerResponse } from 'node:http';
import { getAdminSecret, getBearerToken, sendJson, verifyAuthToken, type VercelRequest } from '../_lib/helpers';

export default async function handler(req: VercelRequest, res: ServerResponse) {
  const token = getBearerToken(req);
  const valid = verifyAuthToken(token, getAdminSecret());
  sendJson(res, 200, { ok: true, authenticated: valid });
}
