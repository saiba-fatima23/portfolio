import type { ServerResponse } from 'node:http';
import { sendJson, type VercelRequest } from '../_lib/helpers';

export default async function handler(req: VercelRequest, res: ServerResponse) {
  if (req.method !== 'GET') {
    sendJson(res, 405, { ok: false, message: 'Method not allowed' });
    return;
  }

  const geminiReady = Boolean((process.env.GEMINI_API_KEY || '').trim());
  const openaiReady = Boolean((process.env.OPENAI_API_KEY || '').trim());

  sendJson(res, 200, {
    ok: true,
    configured: geminiReady || openaiReady,
    activeProvider: geminiReady ? 'Google Gemini Multimodal Image API' : openaiReady ? 'OpenAI Image API' : null,
    instructions:
      geminiReady || openaiReady
        ? 'Live server-side AI image generation provider connected.'
        : 'Add GEMINI_API_KEY or OPENAI_API_KEY in Vercel Project Settings → Environment Variables to enable cloud neural photo-to-anime rendering.',
  });
}
