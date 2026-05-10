import { NextResponse } from 'next/server';

// Contact / subscribe handler. Posts to Resend if RESEND_API_KEY is set,
// otherwise logs and returns ok so dev never blocks the form.
//
// Recipient is the Smore Labs ops inbox per memory — never the founder's
// personal address.

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const OPS_TO = 'claudesonnet111@gmail.com';
const FROM = 'SKḖNĒ <onboarding@resend.dev>';

interface Body {
  name?: string;
  email?: string;
  message?: string;
  intent?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Tiny in-memory rate limit. Survives only as long as the lambda instance,
// which is intentional — Resend handles the real abuse case downstream.
const HITS = new Map<string, { count: number; ts: number }>();
const WINDOW_MS = 60_000;
const LIMIT = 5;

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const rec = HITS.get(ip);
  if (!rec || now - rec.ts > WINDOW_MS) {
    HITS.set(ip, { count: 1, ts: now });
    return false;
  }
  rec.count += 1;
  if (rec.count > LIMIT) return true;
  return false;
}

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON.' }, { status: 400 });
  }

  const name = (body.name ?? '').trim().slice(0, 200);
  const email = (body.email ?? '').trim().slice(0, 200).toLowerCase();
  const message = (body.message ?? '').trim().slice(0, 4000);
  const intent = (body.intent ?? 'unknown').trim().slice(0, 80);

  if (!email || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: 'Please enter a valid email.' }, { status: 400 });
  }

  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
    req.headers.get('x-real-ip') ||
    'unknown';
  if (rateLimited(ip)) {
    return NextResponse.json({ error: 'Too many requests. Try again in a minute.' }, { status: 429 });
  }

  const subject = `[SKĒNĒ] new ${intent} from ${name || email}`;
  const text = [
    `Intent: ${intent}`,
    `Name:   ${name || '(not provided)'}`,
    `Email:  ${email}`,
    '',
    'Message:',
    message || '(none)',
    '',
    `IP: ${ip}`,
  ].join('\n');

  const html = `
    <div style="font-family:Georgia,serif;color:#2b251c">
      <h2 style="font-family:'Cinzel',serif;letter-spacing:.18em;text-transform:uppercase;color:#b9572b;margin:0 0 16px">SKĒNĒ — new submission</h2>
      <table style="border-collapse:collapse;font-size:15px">
        <tr><td style="padding:4px 12px 4px 0;color:#7a6a4f">Intent</td><td>${escapeHtml(intent)}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;color:#7a6a4f">Name</td><td>${escapeHtml(name || '—')}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;color:#7a6a4f">Email</td><td>${escapeHtml(email)}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;color:#7a6a4f">IP</td><td>${escapeHtml(ip)}</td></tr>
      </table>
      ${
        message
          ? `<h3 style="font-family:'Cinzel',serif;letter-spacing:.18em;text-transform:uppercase;font-size:13px;color:#7a6a4f;margin:24px 0 8px">Message</h3><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`
          : ''
      }
    </div>
  `;

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn('[contact] RESEND_API_KEY not set, swallowing:', { intent, email });
    return NextResponse.json({ ok: true, mode: 'logged' });
  }

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: FROM,
        to: [OPS_TO],
        reply_to: email,
        subject,
        text,
        html,
      }),
    });
    if (!r.ok) {
      const detail = await r.text();
      console.error('[contact] resend failed', r.status, detail);
      return NextResponse.json({ error: 'Email service rejected the request.' }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[contact] network error', err);
    return NextResponse.json({ error: 'Network error sending email.' }, { status: 502 });
  }
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
