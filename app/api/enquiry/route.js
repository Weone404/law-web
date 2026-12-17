// POST /api/enquiry — website enquiry form.
// 1. Validates and filters spam (honeypot, minimum fill time, per-IP rate limit).
// 2. Sends the lead to the CRM (Supabase Edge Function crm-leads/legal -> Leads > Legal Group).
// 3. Emails an alert to the firm (Resend), if configured.
// The visitor sees success only if at least one of 2 or 3 worked, so no enquiry is silently lost.

import { FIRM } from '@/lib/firm';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MATTERS = new Set(['Criminal', 'Family', 'Property', 'Civil', 'Other']);
const hits = new Map(); // ip -> [timestamps]; best effort per server instance
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

const clean = (v, max) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max) : '');
const json = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

function normPhone(raw) {
  const d = String(raw || '').replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '');
  return /^[6-9]\d{9}$/.test(d) ? d : null;
}

function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > MAX_PER_WINDOW;
}

async function toCrm(lead) {
  const url = process.env.CRM_LEGAL_INGEST_URL;
  const token = process.env.CRM_LEGAL_INGEST_TOKEN;
  if (!url || !token) return { ok: false, skipped: true };
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(10000),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) { console.error('CRM ingest failed', res.status, JSON.stringify(body).slice(0, 300)); return { ok: false }; }
    return { ok: true, status: body.status, reference: body.reference };
  } catch (e) {
    console.error('CRM ingest error', e?.message);
    return { ok: false };
  }
}

const esc = (s) => String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

async function toEmail(lead, crm) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_ALERT_TO;
  const from = process.env.ENQUIRY_ALERT_FROM;
  if (!key || !to || !from) return { ok: false, skipped: true };
  const rows = [['Name', lead.name], ['Mobile', `+91 ${lead.phone}`], ['Email', lead.email || '—'], ['Matter', lead.matter], ['Advocate', FIRM.advocates.find((a) => a.slug === FIRM.matterAdvocate?.[lead.matter])?.name || '—'], ['Message', lead.message || '—'], ['Page', lead.page || '—'], ['CRM', crm.ok ? `Saved${crm.status === 'duplicate' ? ' (repeat enquiry)' : ''}` : 'NOT saved — add it by hand']];
  const html = `<h2 style="font-family:Georgia,serif">New website enquiry</h2><table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${rows.map(([k, v]) => `<tr><td style="color:#5A6575">${k}</td><td>${esc(v).replace(/\n/g, '<br>')}</td></tr>`).join('')}</table>`;
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      body: JSON.stringify({ from, to: to.split(',').map((s) => s.trim()).filter(Boolean), subject: `New enquiry: ${lead.matter} — ${lead.name}`, html, ...(lead.email ? { reply_to: lead.email } : {}) }),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) { console.error('Email alert failed', res.status, (await res.text()).slice(0, 300)); return { ok: false }; }
    return { ok: true };
  } catch (e) {
    console.error('Email alert error', e?.message);
    return { ok: false };
  }
}

export async function POST(req) {
  const len = Number(req.headers.get('content-length') || 0);
  if (len > 10000) return json(413, { error: 'Request too large.' });
  let body;
  try { body = await req.json(); } catch { return json(400, { error: 'Invalid request.' }); }

  // Spam filters: answer "ok" to bots so they do not retry.
  if (clean(body.website, 200)) return json(200, { ok: true });
  if (Number(body.elapsed) > 0 && Number(body.elapsed) < 2500) return json(200, { ok: true });

  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
  if (limited(ip)) return json(429, { error: 'Too many requests. Please try again in a few minutes or call the office.' });

  const name = clean(body.name, 120);
  const phone = normPhone(body.phone);
  const email = clean(body.email, 200);
  const matter = MATTERS.has(body.matter) ? body.matter : '';
  const message = clean(body.message, 1000);
  if (name.length < 2) return json(422, { error: 'Please enter your name.' });
  if (/[0-9]/.test(name) || !/\p{L}/u.test(name)) return json(422, { error: 'Please enter your name using letters only.' });
  if (!phone) return json(422, { error: 'Please enter a valid 10-digit Indian mobile number.' });
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return json(422, { error: 'Please check the email address.' });
  if (!matter) return json(422, { error: 'Please choose the type of matter.' });
  if (body.consent !== true) return json(422, { error: 'Please tick the consent box so we can reply to you.' });

  const lead = {
    name, phone, email: email || null, matter, message: message || null,
    page: clean(body.page, 200) || null,
    utm_source: clean(body.utm_source, 200) || null, utm_medium: clean(body.utm_medium, 200) || null,
    utm_campaign: clean(body.utm_campaign, 200) || null, gclid: clean(body.gclid, 200) || null,
    consent: true, consent_at: new Date().toISOString(), consent_text: 'I agree that Legal Justice Group may use these details to reply to my enquiry, as set out in the privacy notice.',
  };

  const crm = await toCrm(lead);
  const mail = await toEmail(lead, crm);
  if (!crm.ok && !mail.ok) {
    console.error('Enquiry not delivered anywhere', { crm, mail, matter, page: lead.page });
    return json(503, { error: 'Sorry, your request could not be sent right now. Please try again shortly or contact the office directly.' });
  }
  return json(200, { ok: true });
}

// GET /api/enquiry?health=1 — the CRM's daily form check. Confirms the CRM hand-off works (token accepted, database
// reachable) and that email alerts are configured, without creating a lead or sending an email.
export async function GET(req) {
  if (new URL(req.url).searchParams.get('health') !== '1') return json(404, { error: 'Not found.' });
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
  if (limited(`health:${ip}`)) return json(429, { ok: false, error: 'Too many checks.' });
  const url = process.env.CRM_LEGAL_INGEST_URL;
  const token = process.env.CRM_LEGAL_INGEST_TOKEN;
  let crm = 'not configured';
  if (url && token) {
    try {
      const res = await fetch(url, { method: 'POST', headers: { Authorization: `Bearer ${token}`, 'x-health-check': '1', 'Content-Type': 'application/json' }, body: '{}', signal: AbortSignal.timeout(10000) });
      const b = await res.json().catch(() => ({}));
      crm = res.ok && b.check === true ? 'ok' : `failed (${res.status})`;
    } catch (e) { crm = `failed (${e?.name === 'TimeoutError' ? 'timeout' : 'no answer'})`; }
  }
  const email = process.env.RESEND_API_KEY && process.env.ENQUIRY_ALERT_TO && process.env.ENQUIRY_ALERT_FROM ? 'configured' : 'not configured';
  const ok = crm === 'ok';
  return json(ok ? 200 : 503, { ok, crm, email, ...(ok ? {} : { detail: crm === 'not configured' ? 'CRM hand-off is not configured on the website' : `CRM hand-off ${crm}` }) });
}
