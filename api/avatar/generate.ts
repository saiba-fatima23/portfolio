import type { ServerResponse } from 'node:http';
import { parseJsonBody, sendJson, type VercelRequest } from '../_lib/helpers';

export default async function handler(req: VercelRequest, res: ServerResponse) {
  if (req.method !== 'POST') {
    sendJson(res, 405, { ok: false, message: 'Method not allowed' });
    return;
  }

  try {
    const geminiKey = (process.env.GEMINI_API_KEY || '').trim();
    const openaiKey = (process.env.OPENAI_API_KEY || '').trim();

    const body = await parseJsonBody(req);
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
          'Integration Placeholder Active: Vercel endpoint /api/avatar/generate is live, but neither GEMINI_API_KEY nor OPENAI_API_KEY is configured in Vercel Environment Variables yet. Add your key in Vercel Settings, or use the Studio Parametric Anime Engine right here.',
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
  } catch (err) {
    sendJson(res, 500, { ok: false, message: err instanceof Error ? err.message : 'Server error' });
  }
}
