import Link from 'next/link';
import { CONTENT_UPDATED, formatDate } from '@/lib/site';
import { reviewer } from '@/lib/firm';
import { Arrow, Check, Cross } from '../Icons';

export function MetaLine({ updated = CONTENT_UPDATED }) {
  const lead = reviewer();
  return (
    <p className="meta-line">
      <span>Last updated <time dateTime={updated}>{formatDate(updated)}</time></span>
      {lead ? <span>Reviewed by <Link href="/advocates">{lead.name}</Link></span> : <span>By Legal Justice Group</span>}
    </p>
  );
}

export function CtaCard({ advocate = null, matter = '', title = 'Need an advocate to read your papers?', text = 'Share your documents. An advocate reviews them and replies with your options, the likely timeline and fees. No obligation.' }) {
  return (
    <div className="card card-elev stack">
      {advocate && <p className="small"><span className="tag" style={{ display: 'block', marginBottom: 4 }}>Advocate for this matter</span><Link href={`/advocates#${advocate.slug}`} style={{ fontFamily: 'var(--font-serif)', fontSize: 20, textDecoration: 'none' }}>{advocate.name}</Link></p>}
      <p className="h3" style={{ fontSize: 22 }}>{title}</p>
      <p className="small muted">{text}</p>
      <Link href={matter ? `/contact?matter=${matter}#enquiry` : '/contact#enquiry'} className="btn btn-primary">Request a review<Arrow /></Link>
    </div>
  );
}

export function Tldr({ items }) {
  return (
    <div className="tldr">
      <h2>In short</h2>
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

export function Sources({ items }) {
  if (!items?.length) return null;
  return (
    <section aria-labelledby="sources-h">
      <h2 id="sources-h">Sources</h2>
      <ul>{items.map(([label, url]) => <li key={label}>{url.startsWith('/') ? <Link href={url}>{label}</Link> : <a href={url} target="_blank" rel="noopener noreferrer">{label}</a>}</li>)}</ul>
    </section>
  );
}

export function Assure() {
  return (
    <ul className="assure" aria-label="How we work">
      <li><span className="assure-i" aria-hidden="true">01</span><span><strong>Confidential</strong>What you share stays between you and the advocate.</span></li>
      <li><span className="assure-i" aria-hidden="true">02</span><span><strong>Options in writing</strong>Your choices, the likely timeline and fees, set out clearly.</span></li>
      <li><span className="assure-i" aria-hidden="true">03</span><span><strong>No obligation</strong>You decide whether to go ahead.</span></li>
    </ul>
  );
}
