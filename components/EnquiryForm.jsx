'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Arrow, Tick } from './Icons';

const MATTERS = ['Criminal', 'Family', 'Property', 'Civil', 'Other'];

// variant="glass": the navy hero card. compact: no message box.
export default function EnquiryForm({ compact = false, variant = 'light', defaultMatter = '' }) {
  const [state, setState] = useState({ status: 'idle', message: '' });
  const [matter, setMatter] = useState(defaultMatter);
  const [hint, setHint] = useState('');
  const started = useRef(0);

  useEffect(() => {
    started.current = Date.now();
    const m = new URLSearchParams(window.location.search).get('matter');
    if (m && MATTERS.includes(m)) setMatter(m);
    const onRotate = (e) => setHint(e.detail?.matter || '');
    window.addEventListener('lg:rotate', onRotate);
    return () => window.removeEventListener('lg:rotate', onRotate);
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
    if (!data.matter) { setState({ status: 'err', message: 'Please choose the type of matter.' }); return; }
    if (!data.consent) { setState({ status: 'err', message: 'Please tick the consent box so we can reply to you.' }); return; }
    setState({ status: 'sending', message: '' });
    try {
      const res = await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      const out = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(out.error || 'Something went wrong. Please try again.');
      form.reset();
      setMatter('');
      setState({ status: 'ok', message: 'Thank you. Your request has reached Legal Justice Group. An advocate will reply on the number you gave.' });
      if (typeof window.gtag === 'function') window.gtag('event', 'generate_lead', { form: 'enquiry', matter: data.matter || 'unknown' });
    } catch (err) {
      setState({ status: 'err', message: err.message });
    }
  }

  const glass = variant === 'glass';
  const Title = glass ? 'h2' : 'p';

  return (
    <form className="form" onSubmit={onSubmit} aria-describedby="enquiry-note">
      <div>
        <Title className={glass ? 'enq-title' : 'h3'} style={glass ? undefined : { fontSize: 26 }}>Ask an advocate to review your matter</Title>
        <p id="enquiry-note" className={glass ? 'enq-note' : 'small muted mt-s'}>A reply with your options, likely timeline and fees. No obligation. Please don’t share confidential details here.</p>
      </div>
      <div className="form-row form-row-2">
        <label className="field"><span>Full name</span><input name="name" type="text" autoComplete="name" required maxLength={120} placeholder="Your name" /></label>
        <label className="field"><span>Mobile number</span><input name="phone" type="tel" inputMode="tel" autoComplete="tel" required pattern="[0-9+ \-]{10,16}" maxLength={16} placeholder="10-digit number" /></label>
      </div>
      <fieldset className="mchips">
        <legend>Type of matter</legend>
        <div className="row">
          {MATTERS.map((m) => (
            <label key={m}>
              <input type="radio" name="matter" value={m} checked={matter === m} onChange={() => setMatter(m)} required />
              <span className={!matter && hint === m ? 'hint-glow' : undefined}>{m}</span>
            </label>
          ))}
        </div>
      </fieldset>
      {!compact && <label className="field"><span>Email <span className="hint">(optional)</span></span><input name="email" type="email" autoComplete="email" maxLength={200} /></label>}
      {!compact && <label className="field"><span>In a few lines, what do you need help with? <span className="hint">(optional)</span></span><textarea name="message" maxLength={1000} /></label>}
      <div className="hp" aria-hidden="true"><label>Website<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label></div>
      <label className="consent"><input name="consent" type="checkbox" required /><span>I agree that Legal Justice Group may use these details to reply to my enquiry, as set out in the <Link href="/privacy-policy">privacy notice</Link>.</span></label>
      <button type="submit" className={`btn ${glass ? 'btn-gold' : 'btn-primary'}`} disabled={state.status === 'sending'}>{state.status === 'sending' ? 'Sending…' : <>Send for review<Arrow /></>}</button>
      <div role="status" aria-live="polite">{state.message && <p className={`form-status ${state.status === 'ok' ? 'ok' : 'err'}`}>{state.message}</p>}</div>
      {glass && (
        <p className="trust" style={{ marginTop: -4 }}>
          <span><Tick />No obligation</span><span><Tick />Reply on your number</span><span><Tick />Used only to reply</span>
        </p>
      )}
    </form>
  );
}
