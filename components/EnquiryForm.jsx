'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

const MATTERS = ['Criminal', 'Family', 'Property', 'Civil', 'Other'];

export default function EnquiryForm({ compact = false, defaultMatter = '' }) {
  const [state, setState] = useState({ status: 'idle', message: '' });
  const started = useRef(0);
  const matterRef = useRef(null);
  useEffect(() => {
    started.current = Date.now();
    const m = new URLSearchParams(window.location.search).get('matter');
    if (m && MATTERS.includes(m) && matterRef.current) matterRef.current.value = m;
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries());
    data.consent = fd.get('consent') === 'on';
    data.elapsed = Date.now() - started.current;
    data.page = window.location.pathname;
    const q = new URLSearchParams(window.location.search);
    ['utm_source', 'utm_medium', 'utm_campaign', 'gclid'].forEach((k) => { if (q.get(k)) data[k] = q.get(k); });
    if (!data.consent) { setState({ status: 'err', message: 'Please tick the consent box so we can reply to you.' }); return; }
    setState({ status: 'sending', message: '' });
    try {
      const res = await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      const out = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(out.error || 'Something went wrong. Please try again or call the office.');
      form.reset();
      setState({ status: 'ok', message: 'Thank you. Your request has reached Legal Group. An advocate will reply on the number you gave.' });
      if (typeof window.gtag === 'function') window.gtag('event', 'generate_lead', { form: 'enquiry', matter: data.matter || 'unknown' });
    } catch (err) {
      setState({ status: 'err', message: err.message });
    }
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate={false} aria-describedby="enquiry-note">
      <p className="h3" style={{ fontSize: compact ? 24 : 26 }}>Ask an advocate to review your matter</p>
      <p id="enquiry-note" className="small muted">You get a reply with your options, the likely timeline and fees. There is no obligation. Please do not share confidential details here.</p>
      <label className="field"><span>Full name</span><input name="name" type="text" autoComplete="name" required maxLength={120} /></label>
      <label className="field"><span>Mobile number</span><input name="phone" type="tel" inputMode="tel" autoComplete="tel" required pattern="[0-9+ \-]{10,16}" maxLength={16} placeholder="10-digit number" /></label>
      <label className="field"><span>Email <span className="hint">(optional)</span></span><input name="email" type="email" autoComplete="email" maxLength={200} /></label>
      <label className="field"><span>Type of matter</span>
        <select ref={matterRef} name="matter" defaultValue={defaultMatter} required>
          <option value="" disabled>Choose one</option>
          {MATTERS.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
      </label>
      {!compact && <label className="field"><span>In a few lines, what do you need help with? <span className="hint">(optional)</span></span><textarea name="message" maxLength={1000} /></label>}
      <div className="hp" aria-hidden="true"><label>Website<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label></div>
      <label className="consent"><input name="consent" type="checkbox" required /><span>I agree that Legal Group may use these details to reply to my enquiry, as set out in the <Link href="/privacy-policy">privacy notice</Link>.</span></label>
      <button type="submit" className="btn btn-primary" disabled={state.status === 'sending'}>{state.status === 'sending' ? 'Sending…' : 'Send for review'}</button>
      <div role="status" aria-live="polite">{state.message && <p className={`form-status ${state.status === 'ok' ? 'ok' : 'err'}`}>{state.message}</p>}</div>
    </form>
  );
}
