import Link from 'next/link';

// The small Markdown subset the CRM's blog agent writes: ## and ### headings, - lists, 1. steps,
// | tables |, **bold** and [links](url). Everything is rendered as text nodes (no raw HTML), and only
// https addresses and on-site paths become links.
function inline(text, keyBase) {
  const out = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const k = `${keyBase}-${m.index}`;
    if (m[3]) out.push(<strong key={k}>{m[3]}</strong>);
    else if (/^\/(?!\/)/.test(m[2])) out.push(<Link key={k} href={m[2]}>{m[1]}</Link>);
    else if (/^https:\/\//.test(m[2])) out.push(<a key={k} href={m[2]} target="_blank" rel="noopener noreferrer">{m[1]}</a>);
    else out.push(m[1]);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

const slugId = (h) => h.toLowerCase().replace(/[^a-z0-9\u0900-\u097f]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
const cells = (line) => line.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());

export function mdBlocks(md) {
  return String(md || '').replace(/\r\n/g, '\n').split(/\n{2,}/).map((b) => b.trim()).filter(Boolean)
    .filter((b, i) => !(i === 0 && /^# /.test(b))); // the page header already shows the title
}

/** Headings in the text, for the "On this page" list. */
export const mdHeadings = (md) => mdBlocks(md).filter((b) => b.startsWith('## ')).map((b) => [slugId(b.slice(3)), b.slice(3).trim()]);

export default function Markdown({ md }) {
  return mdBlocks(md).map((block, i) => {
    const key = `b${i}`;
    if (block.startsWith('## ')) return <h2 key={key} id={slugId(block.slice(3))}>{inline(block.slice(3).trim(), key)}</h2>;
    if (block.startsWith('### ')) return <h3 key={key}>{inline(block.slice(4).trim(), key)}</h3>;
    const lines = block.split('\n');
    if (lines.every((l) => /^[-*] /.test(l))) return <ul key={key}>{lines.map((l, j) => <li key={j}>{inline(l.slice(2), `${key}-${j}`)}</li>)}</ul>;
    if (lines.every((l) => /^\d+\. /.test(l))) return <ol key={key}>{lines.map((l, j) => <li key={j}>{inline(l.replace(/^\d+\. /, ''), `${key}-${j}`)}</li>)}</ol>;
    if (lines.length > 2 && lines.every((l) => l.trim().startsWith('|')) && /^\|?\s*:?-{2,}/.test(lines[1].trim())) {
      const head = cells(lines[0]);
      const rows = lines.slice(2).map(cells);
      return (
        <div key={key} className="table-wrap">
          <table>
            <thead><tr>{head.map((h, j) => <th key={j} scope="col">{inline(h, `${key}-h${j}`)}</th>)}</tr></thead>
            <tbody>{rows.map((r, j) => <tr key={j}>{r.map((c, n) => (n === 0 ? <th key={n} scope="row">{inline(c, `${key}-${j}-${n}`)}</th> : <td key={n}>{inline(c, `${key}-${j}-${n}`)}</td>))}</tr>)}</tbody>
          </table>
        </div>
      );
    }
    return <p key={key}>{inline(lines.join(' '), key)}</p>;
  });
}
