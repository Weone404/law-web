'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { Search } from './Icons';

// IPC → BNS, CrPC → BNSS and Evidence Act → BSA lookups from the NCRB corresponding-section tables (public/data/*.json).
export const LAWS = [
  { id: 'ipc-bns', label: 'IPC → BNS', old: 'IPC', neu: 'BNS', ex: ['420', '302', '498A', '406', '506'] },
  { id: 'crpc-bnss', label: 'CrPC → BNSS', old: 'CrPC', neu: 'BNSS', ex: ['438', '439', '482', '125', '156'] },
  { id: 'iea-bsa', label: 'Evidence Act → BSA', old: 'Evidence Act', neu: 'BSA', ex: ['65B', '25', '27'] },
];
// Where a section is the subject of one of our pages, link it.
const PAGES = {
  'ipc-bns': { '420': '/criminal-law/cyber-fraud', '498A': '/family-law/domestic-violence', '406': '/criminal-law/fir-and-complaints' },
  'crpc-bnss': { '438': '/criminal-law/anticipatory-bail', '437': '/criminal-law/bail', '439': '/criminal-law/bail', '482': '/criminal-law/quashing-of-fir', '125': '/family-law/maintenance', '154': '/criminal-law/fir-and-complaints', '102': '/criminal-law/bank-account-frozen' },
  'iea-bsa': {},
};
const keyOf = (t) => (String(t).match(/^(\d+[A-Z]{0,3})\b/) || [])[1] || '';
const tidy = (t) => String(t || '').replace(/\s*\(Change\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
const changed = (t) => /\(Change\)/.test(t || '');

export default function SectionConverter({ initial = 'ipc-bns' }) {
  const [law, setLaw] = useState(initial);
  const [dir, setDir] = useState('old');
  const [q, setQ] = useState('');
  const [data, setData] = useState({});
  const L = LAWS.find((x) => x.id === law);

  useEffect(() => {
    if (data[law]) return;
    let live = true;
    fetch(`/data/${law}.json`).then((r) => r.json()).then((d) => { if (live) setData((x) => ({ ...x, [law]: d })); }).catch(() => {});
    return () => { live = false; };
  }, [law, data]);

  const d = data[law];
  const results = useMemo(() => {
    if (!d) return [];
    const s = q.trim().replace(/^(section|sec\.?|s\.)\s*/i, '').toUpperCase();
    if (!s) return [];
    const col = dir === 'old' ? 1 : 2;
    if (/^\d+[A-Z]{0,3}$/.test(s)) return d.rows.filter((r) => keyOf(r[col]) === s).slice(0, 12);
    const words = s.toLowerCase().split(/\s+/).filter((w) => w.length > 2);
    if (!words.length) return [];
    return d.rows.filter((r) => words.every((w) => (r[1] + ' ' + r[2]).toLowerCase().includes(w))).slice(0, 12);
  }, [d, q, dir]);

  const from = dir === 'old' ? L.old : L.neu, to = dir === 'old' ? L.neu : L.old;
  return (
    <div className="conv">
      <div className="conv-tabs" role="tablist" aria-label="Which law">
        {LAWS.map((x) => (
          <button key={x.id} type="button" role="tab" aria-selected={law === x.id} className={law === x.id ? 'is-on' : ''}
            onClick={() => { setLaw(x.id); setQ(''); }}>{x.label}</button>
        ))}
      </div>
      <div className="conv-row">
        <label className="conv-in">
          <Search />
          <span className="sr-only">{`${from} section number or words`}</span>
          <input type="search" inputMode="text" autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)}
            placeholder={dir === 'old' ? `${L.old} section, e.g. ${L.ex[0]}, or a word` : `${L.neu} section number, or a word`} />
        </label>
        <button type="button" className="conv-swap" onClick={() => setDir(dir === 'old' ? 'new' : 'old')} aria-label={`Switch to ${to} to ${from}`}>
          {from} → {to} <span aria-hidden="true">⇄</span>
        </button>
      </div>
      {dir === 'old' && (
        <p className="conv-ex">Try: {L.ex.map((e) => <button key={e} type="button" onClick={() => setQ(e)}>{L.old} {e}</button>)}</p>
      )}
      <div className="conv-out" aria-live="polite">
        {!d && <p className="muted small">Loading the table…</p>}
        {d && q.trim() && !results.length && <p className="muted small">No match in the NCRB table. Check the number, or search by a word from the section’s title.</p>}
        {results.map((r, i) => {
          const oldK = keyOf(r[1]); const link = PAGES[law][oldK];
          return (
            <div key={i} className="conv-card">
              <div className="conv-col"><p className="conv-k">{L.old}</p><p className="conv-t">{tidy(r[1]) || '—'}</p></div>
              <span className="conv-arrow" aria-hidden="true">→</span>
              <div className="conv-col"><p className="conv-k">{L.neu}</p><p className="conv-t strong">{tidy(r[2]) || '—'}</p></div>
              <div className="conv-meta">
                {changed(r[2]) && <span className="conv-badge">Changed in the new law</span>}
                {/^deleted/i.test(r[2]) && <span className="conv-badge">Dropped in the new law</span>}
                {/^new/i.test(r[1]) && <span className="conv-badge">New in the new law</span>}
                {d.chapters[r[0]] && <span className="conv-ch">{d.chapters[r[0]]}</span>}
                {link && <Link href={link} className="link-u">Our guide to this</Link>}
              </div>
            </div>
          );
        })}
      </div>
      <p className="conv-src small muted">Source: National Crime Records Bureau, corresponding-section table (<a href={d?.source || 'https://www.ncrb.mha.gov.in/'} rel="noopener" target="_blank">NCRB Sankalan</a>). “Changed” means the wording or scope differs; read the new section before relying on it.</p>
    </div>
  );
}
