'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

// Cheque bounce (Section 138 / 142 NI Act) deadline planner: a calendar with the deadline journey beside it.
// Dates are plain calendar dates held as UTC midnights, so no time zone can shift a day.
const DAY = 86400000;
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WEEK = ['S', 'M', 'T', 'W', 'Th', 'F', 'S'];
const WEEK_FULL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const ymd = (d) => d.toISOString().slice(0, 10);
const fromYmd = (s) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || '')); return m ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])) : null; };
const addDays = (d, n) => new Date(d.getTime() + n * DAY);
const addMonths = (d, n) => {
  const y = d.getUTCFullYear(), m = d.getUTCMonth() + n, last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m, Math.min(d.getUTCDate(), last)));
};
const same = (a, b) => !!a && !!b && a.getTime() === b.getTime();
const today = () => { const t = new Date(); return new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate())); };
const long = (d) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const short = (d) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const diff = (a, b) => Math.round((a.getTime() - b.getTime()) / DAY);

// "20/11/2026", "20-11-26", "20 Nov 2026", "20 november", "2026-11-20"
function parseTyped(s, ref) {
  const t = String(s || '').trim().toLowerCase().replace(/(st|nd|rd|th)\b/g, '');
  let m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(t);
  if (m) return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  m = /^(\d{1,2})[/.\-\s](\d{1,2})(?:[/.\-\s](\d{2,4}))?$/.exec(t);
  if (m) { const y = m[3] ? (+m[3] < 100 ? 2000 + +m[3] : +m[3]) : ref.getUTCFullYear(); const d = new Date(Date.UTC(y, +m[2] - 1, +m[1])); return d.getUTCDate() === +m[1] ? d : null; }
  m = /^(\d{1,2})\s*([a-z]{3,9})\.?,?\s*(\d{2,4})?$/.exec(t);
  if (m) {
    const mi = MONTHS.findIndex((x) => x.toLowerCase().startsWith(m[2].slice(0, 3)));
    if (mi < 0) return null;
    const y = m[3] ? (+m[3] < 100 ? 2000 + +m[3] : +m[3]) : ref.getUTCFullYear();
    const d = new Date(Date.UTC(y, mi, +m[1])); return d.getUTCDate() === +m[1] ? d : null;
  }
  return null;
}

const FIELDS = [
  { k: 'cheque', label: 'Cheque date', hint: 'The date written on the cheque' },
  { k: 'memo', label: 'Return memo', hint: 'When the bank told you it bounced' },
  { k: 'served', label: 'Notice received', hint: 'When the drawer got your notice (from tracking)' },
];
const STORE = 'lg-cheque-calc-v1';

function deadlines(v) {
  const c = fromYmd(v.cheque), r = fromYmd(v.memo), s = fromYmd(v.served);
  const out = [];
  if (c) out.push({ id: 'present', k: 'Present the cheque by', d: addDays(addMonths(c, 3), -1), law: 'Valid for three months from its date (RBI)', tone: 'ink' });
  if (r) out.push({ id: 'notice', k: 'Send the demand notice by', d: addDays(r, 30), law: 'Section 138(b): 30 days from the bank’s information', tone: 'ch' });
  if (s) {
    const pay = addDays(s, 15), from = addDays(pay, 1);
    out.push({ id: 'pay', k: 'Drawer can pay until', d: pay, law: `Section 138(c): 15 days from the notice. You can file from ${short(from)}`, tone: 'grey', info: true });
    out.push({ id: 'file', k: 'File the complaint by', d: addMonths(from, 1), law: 'Section 142(1)(b): within one month', tone: 'red' });
  }
  return out;
}

function icsFile(rows) {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
  const ev = rows.filter((r) => !r.info).map((r, i) => [
    'BEGIN:VEVENT', `UID:lg-${r.id}-${ymd(r.d)}-${i}@legalgroup.in`, `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${ymd(r.d).replace(/-/g, '')}`, `DTEND;VALUE=DATE:${ymd(addDays(r.d, 1)).replace(/-/g, '')}`,
    `SUMMARY:Cheque bounce: ${r.k}`, `DESCRIPTION:${r.law}. Worked out on legalgroup.in. General information, not legal advice.`,
    'BEGIN:VALARM', 'TRIGGER:-P3D', 'ACTION:DISPLAY', `DESCRIPTION:${r.k} in 3 days`, 'END:VALARM', 'END:VEVENT',
  ].join('\r\n'));
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Legal Justice Group//Cheque bounce deadlines//EN', 'CALSCALE:GREGORIAN', ...ev, 'END:VCALENDAR'].join('\r\n');
}
const gcal = (r) => `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`Cheque bounce: ${r.k}`)}&dates=${ymd(r.d).replace(/-/g, '')}/${ymd(addDays(r.d, 1)).replace(/-/g, '')}&details=${encodeURIComponent(`${r.law}. Worked out on legalgroup.in.`)}`;

export default function ChequeCalc() {
  const now = useMemo(today, []);
  const [v, setV] = useState({ cheque: '', memo: '', served: '' });
  const [active, setActive] = useState('cheque');
  const [view, setView] = useState(() => new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)));
  const [anim, setAnim] = useState('');
  const [mode, setMode] = useState('days'); // days | months | years
  const [focus, setFocus] = useState(now);
  const [typed, setTyped] = useState('');
  const [typedErr, setTypedErr] = useState('');
  const [calOpen, setCalOpen] = useState(false);
  const gridRef = useRef(null);
  const touch = useRef(null);

  useEffect(() => { try { const s = JSON.parse(localStorage.getItem(STORE) || 'null'); if (s && typeof s === 'object') setV({ cheque: s.cheque || '', memo: s.memo || '', served: s.served || '' }); } catch {} }, []);
  useEffect(() => { try { localStorage.setItem(STORE, JSON.stringify(v)); } catch {} }, [v]);
  // Phone: the calendar is a bottom sheet; hide the contact bar and stop the page scrolling behind it.
  useEffect(() => {
    const sheet = calOpen && typeof window !== 'undefined' && window.matchMedia('(max-width: 719px)').matches;
    document.body.classList.toggle('cc-sheet-open', sheet);
    document.documentElement.style.overflow = sheet ? 'hidden' : '';
    if (!sheet) return undefined;
    const esc = (e) => { if (e.key === 'Escape') setCalOpen(false); };
    window.addEventListener('keydown', esc);
    return () => { window.removeEventListener('keydown', esc); document.body.classList.remove('cc-sheet-open'); document.documentElement.style.overflow = ''; };
  }, [calOpen]);

  const rows = useMemo(() => deadlines(v), [v]);
  const go = useCallback((n) => { setAnim(n > 0 ? 'next' : 'prev'); setView((x) => addMonths(x, n)); }, []);
  const jumpTo = (d) => { const m = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1)); setAnim(m > view ? 'next' : m < view ? 'prev' : ''); setView(m); setFocus(d); };

  const c = fromYmd(v.cheque), r = fromYmd(v.memo), s = fromYmd(v.served);
  const minFor = active === 'memo' ? c : active === 'served' ? (r || c) : null;
  const choose = (d) => {
    if (minFor && d < minFor) return;
    const next = { ...v, [active]: ymd(d) };
    if (active === 'cheque') { if (r && r < d) next.memo = ''; if (s && s < d) next.served = ''; }
    if (active === 'memo' && s && s < d) next.served = '';
    setV(next); setFocus(d); setTyped(''); setTypedErr('');
    const i = FIELDS.findIndex((f) => f.k === active);
    if (i < FIELDS.length - 1 && !next[FIELDS[i + 1].k]) setActive(FIELDS[i + 1].k);
  };
  const pickField = (k) => { setActive(k); const d = fromYmd(v[k]); if (d) jumpTo(d); setMode('days'); setCalOpen(true); };

  const onType = (e) => {
    e.preventDefault();
    const d = parseTyped(typed, now);
    if (!d) { setTypedErr('Try a format like 20/11/2026 or 20 Nov 2026'); return; }
    if (minFor && d < minFor) { setTypedErr(`Must be on or after ${long(minFor)}`); return; }
    jumpTo(d); choose(d);
  };

  // Calendar cells for the visible month (Sunday first)
  const cells = useMemo(() => {
    const y = view.getUTCFullYear(), m = view.getUTCMonth(), lead = new Date(Date.UTC(y, m, 1)).getUTCDay();
    const n = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    return [...Array(lead).fill(null), ...Array.from({ length: n }, (_, i) => new Date(Date.UTC(y, m, i + 1)))];
  }, [view]);
  const mark = useMemo(() => Object.fromEntries(rows.filter((x) => !x.info).map((x) => [ymd(x.d), x.tone])), [rows]);
  const winStart = active === 'served' || active === 'memo' ? r : null;
  const winEnd = winStart ? addDays(winStart, 30) : null;

  const onKey = (e) => {
    const map = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    let d = null;
    if (map[e.key] != null) d = addDays(focus, map[e.key]);
    else if (e.key === 'PageUp') d = addMonths(focus, -1);
    else if (e.key === 'PageDown') d = addMonths(focus, 1);
    else if (e.key === 'Home') d = addDays(focus, -focus.getUTCDay());
    else if (e.key === 'End') d = addDays(focus, 6 - focus.getUTCDay());
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(focus); return; }
    if (!d) return;
    e.preventDefault();
    if (d.getUTCMonth() !== view.getUTCMonth() || d.getUTCFullYear() !== view.getUTCFullYear()) jumpTo(d); else setFocus(d);
  };
  useEffect(() => { gridRef.current?.querySelector('[data-focus="1"]')?.focus({ preventScroll: true }); }, [focus]);

  const onTouchStart = (e) => { const t = e.touches[0]; touch.current = { x: t.clientX, y: t.clientY }; };
  const onTouchEnd = (e) => {
    if (!touch.current) return; const t = e.changedTouches[0]; const dx = t.clientX - touch.current.x, dy = t.clientY - touch.current.y; touch.current = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) go(dx < 0 ? 1 : -1);
  };

  const download = () => {
    const blob = new Blob([icsFile(rows)], { type: 'text/calendar;charset=utf-8' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'cheque-bounce-deadlines.ics';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  // Journey timeline
  const tl = useMemo(() => {
    const pts = [c && { k: 'Cheque', d: c, t: 'ink' }, r && { k: 'Memo', d: r, t: 'ink' }, ...rows.filter((x) => ['notice', 'pay', 'file'].includes(x.id)).map((x) => ({ k: { notice: 'Notice by', pay: '15 days end', file: 'File by' }[x.id], d: x.d, t: x.tone }))].filter(Boolean);
    if (pts.length < 2) return null;
    const a = Math.min(...pts.map((p) => p.d.getTime()), now.getTime()), b = Math.max(...pts.map((p) => p.d.getTime()), now.getTime());
    const pos = (d) => (b === a ? 0 : ((d.getTime() - a) / (b - a)) * 100);
    return { pts: pts.map((p) => ({ ...p, x: pos(p.d) })).sort((p, q) => p.x - q.x), today: pos(now) };
  }, [c, r, rows, now]);
  // Lay labels out on two lanes (below, above) using the track's real width; if three labels would still
  // collide, the journey is shown as a vertical list instead, so text never overlaps.
  const trackRef = useRef(null);
  const [trackW, setTrackW] = useState(0);
  useEffect(() => {
    const el = trackRef.current; if (!el || typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(([e]) => setTrackW(e.contentRect.width)); ro.observe(el);
    return () => ro.disconnect();
  }, [tl]);
  const lanes = useMemo(() => {
    if (!tl || !trackW) return null;
    const need = 96; const lastX = [-1e9, -1e9]; const out = [];
    for (const p of tl.pts) {
      const px = (p.x / 100) * trackW;
      const lane = px - lastX[0] >= need ? 0 : px - lastX[1] >= need ? 1 : -1;
      if (lane < 0) return 'list';
      lastX[lane] = px; out.push({ ...p, up: lane === 1 });
    }
    const tx = (tl.today / 100) * trackW;
    if (out.some((p) => p.up && Math.abs((p.x / 100) * trackW - tx) < 70)) return 'list';
    return out;
  }, [tl, trackW]);

  const Cal = (
    <div className={`cc-cal${calOpen ? ' is-open' : ''}`} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <div className="cc-sheet-bar" aria-hidden="true" />
      <div className="cc-head">
        <div className="cc-title">
          <button type="button" className={`cc-tbtn${mode === 'months' ? ' on' : ''}`} onClick={() => setMode(mode === 'months' ? 'days' : 'months')} aria-label="Choose month">{MONTHS[view.getUTCMonth()]}</button>
          <button type="button" className={`cc-tbtn${mode === 'years' ? ' on' : ''}`} onClick={() => setMode(mode === 'years' ? 'days' : 'years')} aria-label="Choose year">{view.getUTCFullYear()}</button>
        </div>
        <div className="cc-nav">
          <button type="button" className="cc-arrow" aria-label="Previous month" onClick={() => go(-1)}><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg></button>
          <button type="button" className="cc-arrow" aria-label="Next month" onClick={() => go(1)}><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg></button>
        </div>
      </div>

      <div className="cc-quick">
        {[['Today', 0], ['Yesterday', -1], ['A week ago', -7]].map(([t, n]) => {
          const d = addDays(now, n); const off = minFor && d < minFor;
          return <button key={t} type="button" className="cc-pill" disabled={off} onClick={() => { jumpTo(d); choose(d); }}>{t}</button>;
        })}
        <form className="cc-type" onSubmit={onType}>
          <input aria-label="Type a date" placeholder="Type 20/11/2026" value={typed} onChange={(e) => { setTyped(e.target.value); setTypedErr(''); }} inputMode="text" autoComplete="off" />
          <button type="submit" aria-label="Use typed date">↵</button>
        </form>
      </div>
      {typedErr && <p className="cc-err" role="alert">{typedErr}</p>}

      <div className="cc-stage">
        {mode === 'days' && (
          <div key={`${ymd(view)}-${anim}`} className={`cc-month cc-${anim || 'none'}`}>
            <div className="cc-week" aria-hidden="true">{WEEK.map((w, i) => <span key={i}>{w}</span>)}</div>
            <div className="cc-grid" role="grid" aria-label={`${MONTHS[view.getUTCMonth()]} ${view.getUTCFullYear()}`} ref={gridRef} onKeyDown={onKey}>
              {cells.map((d, i) => {
                if (!d) return <span key={`b${i}`} className="cc-blank" />;
                const k = ymd(d), sel = same(d, fromYmd(v[active]));
                const other = FIELDS.some((f) => f.k !== active && same(d, fromYmd(v[f.k])));
                const off = minFor && d < minFor;
                const inWin = winStart && d > winStart && d <= winEnd;
                const cls = ['cc-day', sel && 'sel', other && 'other', same(d, now) && 'today', off && 'off', inWin && 'win', mark[k] && `mk-${mark[k]}`].filter(Boolean).join(' ');
                return (
                  <button key={k} type="button" role="gridcell" className={cls} disabled={!!off} aria-selected={sel}
                    data-focus={same(d, focus) ? '1' : undefined} tabIndex={same(d, focus) ? 0 : -1}
                    aria-label={`${WEEK_FULL[d.getUTCDay()]}, ${long(d)}${mark[k] ? ' (deadline)' : ''}`}
                    onClick={() => choose(d)} onFocus={() => setFocus(d)}>
                    <span>{d.getUTCDate()}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
        {mode === 'months' && (
          <div className="cc-pickgrid cc-zoom">
            {MONTHS.map((m, i) => <button key={m} type="button" className={i === view.getUTCMonth() ? 'on' : ''} onClick={() => { setAnim(''); setView(new Date(Date.UTC(view.getUTCFullYear(), i, 1))); setMode('days'); }}>{m.slice(0, 3)}</button>)}
          </div>
        )}
        {mode === 'years' && (
          <div className="cc-pickgrid cc-zoom">
            {Array.from({ length: 12 }, (_, i) => now.getUTCFullYear() - 9 + i).map((y) => <button key={y} type="button" className={y === view.getUTCFullYear() ? 'on' : ''} onClick={() => { setAnim(''); setView(new Date(Date.UTC(y, view.getUTCMonth(), 1))); setMode('months'); }}>{y}</button>)}
          </div>
        )}
      </div>
      <div className="cc-legend" aria-hidden="true">
        <span><i className="lg-sel" />Selected</span><span><i className="lg-today" />Today</span>
        {winStart && <span><i className="lg-win" />30-day notice window</span>}
        <span><i className="lg-red" />File by</span>
      </div>
      <button type="button" className="cc-done" onClick={() => setCalOpen(false)}>Done</button>
    </div>
  );

  return (
    <div className="cc">
      <div className="cc-fields" role="tablist" aria-label="Which date are you setting?">
        {FIELDS.map((f, i) => {
          const d = fromYmd(v[f.k]);
          return (
            <button key={f.k} type="button" role="tab" aria-selected={active === f.k} className={`cc-field${active === f.k ? ' on' : ''}${d ? ' set' : ''}`} onClick={() => pickField(f.k)}>
              <span className="cc-step">{d ? '✓' : i + 1}</span>
              <span className="cc-ftext"><span className="cc-flabel">{f.label}{f.k === 'served' && <em> optional</em>}</span><span className="cc-fval">{d ? long(d) : 'Pick a date'}</span><span className="cc-fhint">{f.hint}</span></span>
            </button>
          );
        })}
      </div>

      <div className="cc-body">
        {Cal}
        {calOpen && <button type="button" className="cc-scrim" aria-label="Close calendar" onClick={() => setCalOpen(false)} />}

        <div className="cc-side" aria-live="polite">
          <div className="cc-side-head"><p className="cc-side-title">Your deadlines</p>{(v.cheque || v.memo || v.served) && <button type="button" className="cc-clear" onClick={() => { setV({ cheque: '', memo: '', served: '' }); setActive('cheque'); }}>Clear</button>}</div>
          {!rows.length && <p className="cc-empty">Pick the date on the cheque to begin. Each date you add fills in the next deadline.</p>}
          <ol className="cc-list">
            {rows.map((x, i) => {
              const left = diff(x.d, now), urgent = !x.info && left >= 0 && left < 5, past = !x.info && left < 0;
              return (
                <li key={x.id} className={`cc-item t-${x.tone}${past ? ' past' : ''}`} style={{ animationDelay: `${i * 60}ms` }}>
                  <div><p className="cc-ik">{x.k}</p><p className="cc-il">{x.law}</p></div>
                  <div className="cc-iv"><p className="cc-date">{short(x.d)}<span> {x.d.getUTCFullYear()}</span></p>
                    {!x.info && <span className={`cc-count${urgent ? ' urgent' : ''}${past ? ' gone' : ''}`}>{past ? 'Passed' : left === 0 ? 'Today' : `${left} day${left === 1 ? '' : 's'} left`}</span>}
                  </div>
                </li>
              );
            })}
          </ol>
          {rows.some((x) => !x.info) && (
            <div className="cc-add">
              <button type="button" className="btn btn-primary cc-addbtn" onClick={download}>Add to calendar<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg></button>
              <p className="cc-addnote">Apple and Outlook open the file directly, with a reminder 3 days before. Google: {rows.filter((x) => !x.info).map((x, i) => <a key={x.id} href={gcal(x)} target="_blank" rel="noopener">{i ? ', ' : ''}{x.k.replace(/ by$/, '').toLowerCase()}</a>)}.</p>
            </div>
          )}
        </div>
      </div>

      {tl && (
        <div className={`cc-tl${lanes === 'list' ? ' as-list' : ''}`} aria-label="Deadline journey">
          <div className="cc-track" ref={trackRef}><span className="cc-today-mark" style={{ left: `${tl.today}%` }}><b>Today</b></span>
            {Array.isArray(lanes) && lanes.map((p, i) => <span key={i} className={`cc-pt t-${p.t}${p.up ? ' up' : ''}`} style={{ left: `${p.x}%` }}><i /><em>{p.k}</em><small>{short(p.d)}</small></span>)}
          </div>
          <ol className="cc-tl-list">{tl.pts.map((p, i) => <li key={i} className={`t-${p.t}`}><i /><span>{p.k}</span><small>{short(p.d)} {p.d.getUTCFullYear()}</small></li>)}</ol>
        </div>
      )}
      <p className="cc-foot">Dates are counted the way courts usually count them, leaving out the first day. Treat them as the latest possible dates and act earlier. Your dates stay on this device only. General information, not legal advice.</p>
    </div>
  );
}
