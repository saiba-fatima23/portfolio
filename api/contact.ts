import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { ServerResponse } from 'node:http';
import { getWritableStoreDir, parseJsonBody, sendJson, type VercelRequest } from './_lib/helpers';

export default async function handler(req: VercelRequest, res: ServerResponse) {
  if (req.method !== 'POST') {
    sendJson(res, 405, { ok: false, message: 'Method not allowed' });
    return;
  }

  try {
    const body = await parseJsonBody(req);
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

    const transmission = {
      id: crypto.randomUUID(),
      name,
      email,
      category,
      subject,
      message,
      receivedAt: new Date().toISOString(),
    };

    try {
      const storeDir = getWritableStoreDir();
      const msgFile = path.join(storeDir, 'messages.json');
      const existing: unknown[] = fs.existsSync(msgFile)
        ? (JSON.parse(fs.readFileSync(msgFile, 'utf8')) as unknown[])
        : [];
      existing.unshift(transmission);
      fs.writeFileSync(msgFile, JSON.stringify(existing.slice(0, 200), null, 2), 'utf8');
    } catch {
      // Non-fatal if ephemeral storage unavailable
    }

    let deliveryMode: 'resend' | 'webhook' | 'serverless_logged' = 'serverless_logged';
    const resendKey = (process.env.RESEND_API_KEY || '').trim();
    const webhookUrl = (process.env.CONTACT_WEBHOOK_URL || '').trim();
    const toEmail = process.env.CONTACT_TO_EMAIL || 'nadia.almansoor@nebula-ai.dev';

    if (resendKey) {
      const emailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${resendKey}`,
        },
        body: JSON.stringify({
          from: 'NEBULA Portfolio <onboarding@resend.dev>',
          to: [toEmail],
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
        deliveryMode === 'serverless_logged'
          ? 'Transmission validated & logged! Configure RESEND_API_KEY or CONTACT_WEBHOOK_URL in Vercel Environment Variables to forward emails directly to your inbox.'
          : 'Transmission delivered via live external relay!',
    });
  } catch (err) {
    sendJson(res, 500, { ok: false, message: err instanceof Error ? err.message : 'Server error' });
  }
}
