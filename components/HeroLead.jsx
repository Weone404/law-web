'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Search } from './Icons';

// Rotating headline + "What do you need help with?" search + popular matters.
// Screen readers and search engines get one complete headline; the rotating word is decorative.
export const ROTATION = [
  { word: 'Bail', matter: 'Criminal', href: '/criminal-law/bail' },
  { word: 'Divorce', matter: 'Family', href: '/family-law/divorce' },
  { word: 'Cheque bounce', matter: 'Criminal', href: '/criminal-law/cheque-bounce' },
  { word: 'Property disputes', matter: 'Property', href: '/property-law/property-disputes' },
  { word: 'Anticipatory bail', matter: 'Criminal', href: '/criminal-law/anticipatory-bail' },
  { word: 'Child custody', matter: 'Family', href: '/family-law/child-custody' },
  { word: 'Domestic violence', matter: 'Family', href: '/family-law/domestic-violence' },
  { word: 'Consumer cases', matter: 'Civil', href: '/civil-law/consumer-complaints' },
  { word: 'FIR quashing', matter: 'Criminal', href: '/criminal-law/quashing-of-fir' },
  { word: 'Legal notices', matter: 'Civil', href: '/civil-law/legal-notice' },
];

const norm = (s) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9 ]/g, ' ');

export default function HeroLead({ items, lede }) {
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState(-1);
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [sel, setSel] = useState(0);
  const router = useRouter();
  const listId = useId();
  const boxRef = useRef(null);

  useEffect(() => {
    const t = setInterval(() => {
      if (document.hidden) return;
      setI((x) => { setPrev(x); return (x + 1) % ROTATION.length; });
    }, 2600);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    const send = () => window.dispatchEvent(new CustomEvent('lg:rotate', { detail: ROTATION[i] }));
    send();
    const t = setTimeout(send, 50); // the form may mount after the first event
    return () => clearTimeout(t);
  }, [i]);
  useEffect(() => {
    const close = (e) => { if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false); };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, []);

  const results = useMemo(() => {
    const terms = norm(q).split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return items
      .map((it) => {
        const hay = norm(`${it.label} ${it.keys || ''}`);
        const hits = terms.filter((t) => hay.includes(t)).length;
        const score = hits === terms.length ? hits * 10 + (norm(it.label).startsWith(terms[0]) ? 5 : 0) + (it.kind === 'Service' ? 3 : it.kind === 'Guide' ? 2 : 0) : 0;
        return { ...it, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 7);
  }, [q, items]);

  const onKey = (e) => {
    if (!results.length) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); setSel((s) => (s + 1) % results.length); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => (s - 1 + results.length) % results.length); }
    else if (e.key === 'Enter') { e.preventDefault(); router.push(results[sel].href); }
    else if (e.key === 'Escape') setOpen(false);
  };

  return (
    <>
      <h1 className="h1">
        <span className="sr-only">Clear counsel for criminal, family, property and civil matters</span>
        <span aria-hidden="true">
          Clear counsel for
          <span className="rot">
            {ROTATION.map((r, k) => (
              <span key={r.word} className={`rot-word${k === i ? ' on' : k === prev ? ' off' : ''}`}>{r.word}.</span>
            ))}
          </span>
        </span>
      </h1>
      <p className="lede">{lede}</p>

      <div className="finder" ref={boxRef}>
        <div className="finder-box">
          <Search />
          <label htmlFor={`${listId}-in`} className="sr-only">What do you need help with?</label>
          <input
            id={`${listId}-in`} type="search" autoComplete="off" placeholder="Search: bail, divorce, property…"
            role="combobox" aria-expanded={open && q.length > 0} aria-controls={`${listId}-list`} aria-autocomplete="list"
            aria-activedescendant={open && results[sel] ? `${listId}-o${sel}` : undefined}
            value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); setSel(0); }} onFocus={() => setOpen(true)} onKeyDown={onKey}
          />
        </div>
        {open && q.trim() && (
          <ul className="finder-list" id={`${listId}-list`} role="listbox">
            {results.length ? results.map((r, k) => (
              <li key={r.href} role="presentation">
                <Link id={`${listId}-o${k}`} role="option" aria-selected={k === sel} href={r.href} onMouseEnter={() => setSel(k)}>
                  <span>{r.label}</span><span className="k">{r.kind}</span>
                </Link>
              </li>
            )) : <li className="empty" role="presentation">No match yet. Try “bail”, “divorce” or “property”, or send your matter in the form.</li>}
          </ul>
        )}
      </div>

      <div className="chips" aria-label="Popular matters">
        <span className="chips-label">Popular:</span>
        {ROTATION.slice(0, 8).map((r, k) => (
          <Link key={r.href} href={r.href} className={`chip${k === i ? ' is-on' : ''}`}>{r.word}</Link>
        ))}
      </div>
    </>
  );
}
