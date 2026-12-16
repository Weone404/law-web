'use client';

import { useMemo, useState } from 'react';

// Section 138 / 142 NI Act deadlines. Dates are handled as plain calendar dates (no time zone shifts).
const parse = (s) => { const [y, m, d] = String(s).split('-').map(Number); return y && m && d ? new Date(Date.UTC(y, m - 1, d)) : null; };
const addDays = (dt, n) => new Date(dt.getTime() + n * 86400000);
const addMonths = (dt, n) => {
  const y = dt.getUTCFullYear(), m = dt.getUTCMonth() + n, d = dt.getUTCDate();
  const last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m, Math.min(d, last)));
};
const fmt = (dt) => dt.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const todayUTC = () => { const t = new Date(); return new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate())); };

export default function ChequeCalc() {
  const [cheque, setCheque] = useState('');
  const [memo, setMemo] = useState('');
  const [served, setServed] = useState('');
  const out = useMemo(() => {
    const c = parse(cheque), r = parse(memo), s = parse(served), now = todayUTC();
    const rows = [];
    if (c) rows.push({ k: 'Present the cheque by', v: addDays(addMonths(c, 3), -1), law: 'Validity: three months from the cheque date (RBI)', note: 'If it was presented later, Section 138 does not apply.' });
    if (r) rows.push({ k: 'Send the demand notice by', v: addDays(r, 30), law: 'Section 138(b): within 30 days of the bank’s information', note: 'Send by registered post and email; keep the receipts.' });
    if (s) {
      const pay = addDays(s, 15), cause = addDays(pay, 1);
      rows.push({ k: 'Drawer can pay until', v: pay, law: 'Section 138(c): 15 days from receiving the notice' });
      rows.push({ k: 'Complaint can be filed from', v: cause, law: 'The offence is complete once the 15 days pass unpaid' });
      rows.push({ k: 'File the complaint by', v: addMonths(cause, 1), law: 'Section 142(1)(b): within one month', note: 'A late complaint needs an application explaining the delay.' });
    }
    return rows.map((x) => ({ ...x, past: x.v < now && !/from$|until$/.test(x.k) }));
  }, [cheque, memo, served]);

  return (
    <div className="calc">
      <div className="calc-grid">
        <label className="field">Date on the cheque<input type="date" value={cheque} onChange={(e) => setCheque(e.target.value)} /></label>
        <label className="field">Date you got the bank’s return memo<input type="date" value={memo} onChange={(e) => setMemo(e.target.value)} /></label>
        <label className="field">Date the drawer received your notice (optional)<input type="date" value={served} onChange={(e) => setServed(e.target.value)} /></label>
      </div>
      <p className="calc-hint">Take the delivery date from India Post tracking. If the notice was refused or not claimed, courts usually treat the date of that report as the date of service.</p>
      <div className="calc-out" aria-live="polite">
        {!out.length && <p className="muted small">Enter a date to see your deadlines.</p>}
        {out.map((x) => (
          <div key={x.k} className={`calc-row${x.past ? ' is-past' : ''}`}>
            <div><p className="calc-k">{x.k}</p><p className="calc-law">{x.law}</p></div>
            <div className="calc-v"><p>{fmt(x.v)}</p>{x.past && <p className="calc-warn">This date has passed</p>}{x.note && <p className="calc-note">{x.note}</p>}</div>
          </div>
        ))}
      </div>
      <p className="small muted calc-src">Dates are counted as courts usually count them, leaving out the first day. Treat them as the latest possible dates and act earlier. This is general information, not legal advice for your case.</p>
    </div>
  );
}
