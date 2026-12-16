import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import SectionConverter from '@/components/SectionConverter';
import { CtaCard, MetaLine, Sources } from '@/components/templates/Bits';
import { advocateFor } from '@/lib/firm';
import { meta } from '@/lib/seo';
import { breadcrumbNode, faqNode, graph, webPageNode } from '@/lib/schema';
import IPC from '@/public/data/ipc-bns.json';
import CRPC from '@/public/data/crpc-bnss.json';

const UPDATED = '2026-12-16';
const path = '/tools/ipc-to-bns-converter';
const title = 'IPC to BNS Converter: Find the New Section Number';
const description = 'Convert IPC to BNS, CrPC to BNSS and Evidence Act to BSA section numbers, from the official NCRB table. Examples: IPC 420 is BNS 318(4), CrPC 438 is BNSS 482.';
export const metadata = meta({ path, title, description });

const keyOf = (t) => (String(t).match(/^(\d+[A-Z]{0,3})\b/) || [])[1] || '';
const tidy = (t) => String(t || '').replace(/\s*\(Change\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
const pick = (d, keys) => keys.map((k) => [k, d.rows.find((r) => keyOf(r[1]) === k)]).filter(([, r]) => r);
const COMMON_IPC = ['34', '120B', '302', '304B', '307', '323', '354', '376', '379', '406', '420', '498A', '506', '509'];
const COMMON_CRPC = ['41A', '125', '154', '156', '161', '164', '167', '173', '437', '438', '439', '482'];

const faqs = [
  { q: 'What is IPC 420 in BNS?', a: 'Cheating and dishonestly inducing delivery of property, Section 420 of the IPC, is Section 318(4) of the Bharatiya Nyaya Sanhita.' },
  { q: 'What is IPC 302 in BNS?', a: 'Punishment for murder, Section 302 of the IPC, is Section 103 of the BNS. The NCRB table marks it as changed, because Section 103 also covers murder by a group on certain grounds.' },
  { q: 'What is CrPC 438 in BNSS?', a: 'Anticipatory bail, Section 438 of the CrPC, is Section 482 of the Bharatiya Nagarik Suraksha Sanhita. Regular bail by the Sessions Court or High Court, CrPC 439, is BNSS 483.' },
  { q: 'Which law applies to an old case?', a: 'Offences committed before 1 July 2024 are tried under the IPC, and proceedings pending on that date continue under the CrPC. The new numbers apply to offences and proceedings after that date.' },
  { q: 'Is this converter official?', a: 'The mappings come from the corresponding-section tables published by the National Crime Records Bureau. A changed section may differ in wording or punishment, so always read the new section itself.' },
];

export default function ConverterPage() {
  const crumbs = [{ name: 'Home', href: '/' }, { name: 'Tools', href: '/tools' }, { name: 'IPC to BNS converter', href: path }];
  const Table = ({ rows, a, b, cap }) => (
    <div className="table-wrap"><table><caption>{cap}</caption><thead><tr><th>{a}</th><th>{b}</th></tr></thead>
      <tbody>{rows.map(([k, r]) => <tr key={k}><th scope="row">{tidy(r[1])}</th><td>{tidy(r[2])}</td></tr>)}</tbody></table></div>
  );
  return (
    <>
      <JsonLd data={graph(webPageNode({ path, name: title, description, reviewed: true, updated: UPDATED }), breadcrumbNode(crumbs), faqNode(path, faqs))} />
      <header className="page-head">
        <div className="wrap">
          <Breadcrumbs items={crumbs} />
          <h1 className="h1-page">IPC to BNS converter</h1>
          <p className="answer">Type an old section number to find its new one. IPC sections now sit in the Bharatiya Nyaya Sanhita (BNS), CrPC in the Bharatiya Nagarik Suraksha Sanhita (BNSS) and the Evidence Act in the Bharatiya Sakshya Adhiniyam (BSA), in force since 1 July 2024. For example, IPC 420 is BNS 318(4).</p>
          <MetaLine updated={UPDATED} />
        </div>
      </header>
      <div className="wrap article">
        <article className="prose">
          <SectionConverter />
          <h2 id="common-ipc">Common IPC sections and their BNS numbers</h2>
          <Table rows={pick(IPC, COMMON_IPC)} a="IPC" b="BNS" cap="Frequently searched IPC sections" />
          <h2 id="common-crpc">Common CrPC sections and their BNSS numbers</h2>
          <Table rows={pick(CRPC, COMMON_CRPC)} a="CrPC" b="BNSS" cap="Frequently searched CrPC sections" />
          <h2 id="faq">Questions people ask</h2>
          {faqs.map((f) => <div key={f.q} className="mt"><h3 className="h3" style={{ fontSize: 21 }}>{f.q}</h3><p className="mt-s">{f.a}</p></div>)}
          <Sources items={[['NCRB: corresponding sections, BNS and IPC', 'https://www.ncrb.mha.gov.in/uploads/SankalanPortal/SectionTableBNS.html'], ['NCRB: corresponding sections, BNSS and CrPC', 'https://www.ncrb.mha.gov.in/uploads/SankalanPortal/SectionTableBNSS.html'], ['NCRB: corresponding sections, BSA and Evidence Act', 'https://www.ncrb.mha.gov.in/uploads/SankalanPortal/SectionTableBSA.html']]} />
          <p className="note-soft">A lookup tool for general information. It is not legal advice; read the current text of the section before relying on it. See also the <Link href="/laws/bharatiya-nyaya-sanhita">BNS</Link> and <Link href="/laws/bharatiya-nagarik-suraksha-sanhita">BNSS</Link> summaries.</p>
        </article>
        <aside className="aside-sticky stack-l"><CtaCard advocate={advocateFor('criminal-law', null)} matter="Criminal" /></aside>
      </div>
    </>
  );
}
