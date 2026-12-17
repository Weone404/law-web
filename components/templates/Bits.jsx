import Link from 'next/link';
import { CONTENT_UPDATED, formatDate } from '@/lib/site';
import { reviewer } from '@/lib/firm';
import { HI_ADVOCATES, UI, formatDateHi } from '@/lib/i18n';
import { Arrow, Check, Cross } from '../Icons';

export function MetaLine({ updated = CONTENT_UPDATED, lang = 'en', reviewedBy = null }) {
  const L = UI[lang];
  const lead = reviewedBy || reviewer();
  const leadName = lead && (lang === 'hi' ? HI_ADVOCATES[lead.slug] || lead.name : lead.name);
  return (
    <p className="meta-line">
      <span>{L.lastUpdated} <time dateTime={updated}>{lang === 'hi' ? formatDateHi(updated) : formatDate(updated)}</time></span>
      {lead ? <span>{L.reviewedBy}: <Link href="/advocates">{leadName}</Link></span> : <span>{L.byFirm}</span>}
    </p>
  );
}

export function CtaCard({ advocate = null, matter = '', lang = 'en', title, text }) {
  const L = UI[lang];
  title = title || L.ctaTitle; text = text || L.ctaText;
  const advName = advocate && (lang === 'hi' ? HI_ADVOCATES[advocate.slug] || advocate.name : advocate.name);
  return (
    <div className="card card-elev stack">
      {advocate && <p className="small"><span className="tag" style={{ display: 'block', marginBottom: 4 }}>{L.advocateFor}</span><Link href={`/advocates#${advocate.slug}`} style={{ fontFamily: 'var(--font-serif)', fontSize: 20, textDecoration: 'none' }}>{advName}</Link></p>}
      <p className="h3" style={{ fontSize: 22 }}>{title}</p>
      <p className="small muted">{text}</p>
      <Link href={matter ? `/contact?matter=${matter}#enquiry` : '/contact#enquiry'} className="btn btn-primary">{L.ctaBtn}<Arrow /></Link>
    </div>
  );
}

export function Tldr({ items, lang = 'en' }) {
  return (
    <div className="tldr">
      <h2>{UI[lang].inShort}</h2>
      <ul>{items.map((t) => <li key={t}>{t}</li>)}</ul>
    </div>
  );
}

export { default as Toc } from '../Toc';

export function CheckList({ items, negative = false }) {
  return <ul className="checks">{items.map((t) => <li key={t}>{negative ? <Cross /> : <Check />}<span>{t}</span></li>)}</ul>;
}

export function LawTable({ caption, rows, head = ['Section', 'What it covers'] }) {
  return (
    <div className="table-wrap">
      <table>
        <caption>{caption}</caption>
        <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r) => <tr key={r.join('|')}>{r.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}</tr>)}</tbody>
      </table>
    </div>
  );
}

export function Sources({ items, lang = 'en' }) {
  if (!items?.length) return null;
  return (
    <section aria-labelledby="sources-h">
      <h2 id="sources-h">{UI[lang].sources}</h2>
      <ul>{items.map(([label, url]) => <li key={label}>{url.startsWith('/') ? <Link href={url}>{label}</Link> : <a href={url} target="_blank" rel="noopener noreferrer">{label}</a>}</li>)}</ul>
    </section>
  );
}

export function Assure({ lang = 'en' }) {
  const L = UI[lang];
  return (
    <ul className="assure" aria-label={L.howWeWork}>
      {L.assure.map(([t, d], i) => <li key={t}><span className="assure-i" aria-hidden="true">{`0${i + 1}`}</span><span><strong>{t}</strong>{d}</span></li>)}
    </ul>
  );
}
