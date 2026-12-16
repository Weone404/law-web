'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Search } from './Icons';

// Rotating headline + "What do you need help with?" search + popular matters.
// Screen readers and search engines get one complete headline; the rotating word is decorative.
export const ROTATION = [
  { word: 'criminal matters', chip: 'Bail', matter: 'Criminal', href: '/criminal-law/bail' },
  { word: 'bail', chip: 'Bail', matter: 'Criminal', href: '/criminal-law/bail' },
  { word: 'divorce', chip: 'Divorce', matter: 'Family', href: '/family-law/divorce' },
  { word: 'cheque bounce', chip: 'Cheque bounce', matter: 'Criminal', href: '/criminal-law/cheque-bounce' },
  { word: 'property disputes', chip: 'Property disputes', matter: 'Property', href: '/property-law/property-disputes' },
  { word: 'anticipatory bail', chip: 'Anticipatory bail', matter: 'Criminal', href: '/criminal-law/anticipatory-bail' },
  { word: 'child custody', chip: 'Child custody', matter: 'Family', href: '/family-law/child-custody' },
  { word: 'family matters', chip: 'Divorce', matter: 'Family', href: '/family-law' },
  { word: 'consumer cases', chip: 'Consumer cases', matter: 'Civil', href: '/civil-law/consumer-complaints' },
  { word: 'civil matters', chip: 'Legal notices', matter: 'Civil', href: '/civil-law' },
];
const POPULAR = [
  { label: 'Bail', href: '/criminal-law/bail' },
  { label: 'Divorce', href: '/family-law/divorce' },
  { label: 'Cheque bounce', href: '/criminal-law/cheque-bounce' },
  { label: 'Property disputes', href: '/property-law/property-disputes' },
  { label: 'Child custody', href: '/family-law/child-custody' },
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
  const listRef = useRef(null);
  const [glass, setGlass] = useState(null);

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

  const showList = open && q.trim().length > 0;
  useLayoutEffect(() => {
    const ul = listRef.current;
    const a = ul && ul.querySelector(`#${CSS.escape(`${listId}-o${sel}`)}`);
    if (!a) { setGlass(null); return; }
    const li = a.parentElement; setGlass({ y: li.offsetTop, h: li.offsetHeight });
    a.scrollIntoView({ block: 'nearest' });
  }, [sel, results, showList, listId]);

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
          <span className="rot block">
            {ROTATION.map((r, k) => (
              <span key={r.word} className={`rot-word${k === i ? ' on' : k === prev ? ' off' : ''}`}>{r.word}.</span>
            ))}
          </span>
        </span>
      </h1>
      {lede ? <p className="lede">{lede}</p> : null}

      <div className="finder" ref={boxRef}>
        <div className="finder-box">
          <Search />
          <label htmlFor={`${listId}-in`} className="sr-only">What do you need help with?</label>
          <input
            id={`${listId}-in`} type="search" autoComplete="off" placeholder="Search a matter: bail, divorce, property…"
            role="combobox" aria-expanded={open && q.length > 0} aria-controls={`${listId}-list`} aria-autocomplete="list"
            aria-activedescendant={open && results[sel] ? `${listId}-o${sel}` : undefined}
            value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); setSel(0); }} onFocus={() => setOpen(true)} onKeyDown={onKey}
          />
        </div>
        {open && q.trim() && (
          <ul className="finder-list" id={`${listId}-list`} role="listbox" ref={listRef}>
            {results.length && glass ? (
              <li className="finder-glass" role="presentation" aria-hidden="true" style={{ transform: `translateY(${glass.y}px)`, height: glass.h }} />
            ) : null}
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

      <div className="chips" aria-label="Most asked matters">
        <span className="chips-label">Most asked</span>
        {POPULAR.map((r) => (
          <Link key={r.href} href={r.href} className={`chip${ROTATION[i].chip === r.label ? ' is-on' : ''}`}>{r.label}</Link>
        ))}
      </div>
    </>
  );
}
