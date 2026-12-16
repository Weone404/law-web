import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import ChequeCalc from '@/components/ChequeCalc';
import { CtaCard, LawTable, MetaLine, Sources } from '@/components/templates/Bits';
import { advocateFor } from '@/lib/firm';
import { meta } from '@/lib/seo';
import { breadcrumbNode, faqNode, graph, webPageNode } from '@/lib/schema';

const UPDATED = '2026-12-16';
const path = '/tools/cheque-bounce-deadline-calculator';
const title = 'Cheque Bounce Deadline Calculator (Section 138 NI Act)';
const description = 'Enter the cheque date, return memo date and notice delivery date to get every Section 138 deadline: notice, 15-day payment window and the last date to file.';
export const metadata = meta({ path, title, description });

const faqs = [
  { q: 'When does the 15-day period start?', a: 'From the date the drawer receives your demand notice, not the date you posted it. Use the delivery date from the postal tracking report.' },
  { q: 'What if I missed the 30-day notice deadline?', a: 'A notice sent after 30 days does not support a Section 138 complaint for that dishonour. If the cheque is still within its validity, it can be presented again and a fresh notice sent within 30 days of the new return.' },
  { q: 'What if I file the complaint late?', a: 'Section 142(1)(b) lets the court take a late complaint if you show sufficient cause for the delay. File an application explaining the reason, with documents.' },
];

export default function ChequeCalcPage() {
  const crumbs = [{ name: 'Home', href: '/' }, { name: 'Tools', href: '/tools' }, { name: 'Cheque bounce deadline calculator', href: path }];
  return (
    <>
      <JsonLd data={graph(webPageNode({ path, name: title, description, reviewed: true, updated: UPDATED }), breadcrumbNode(crumbs), faqNode(path, faqs))} />
      <header className="page-head">
        <div className="wrap">
          <Breadcrumbs items={crumbs} />
          <h1 className="h1-page">Cheque bounce deadline calculator</h1>
          <p className="answer">A cheque bounce case under Section 138 of the Negotiable Instruments Act runs on fixed deadlines: present within three months, send notice within 30 days of the return memo, allow 15 days to pay, then file within one month. Enter your dates to see each deadline.</p>
          <MetaLine updated={UPDATED} />
        </div>
      </header>
      <section className="wrap cc-wrap" aria-label="Deadline planner"><ChequeCalc /></section>
      <div className="wrap article">
        <article className="prose">
          <h2 id="rules">Which deadlines apply?</h2>
          <LawTable caption="Cheque bounce deadlines" head={['Step', 'Time limit']} rows={[['Present the cheque', 'Within 3 months of the cheque date'], ['Send the demand notice', 'Within 30 days of the return memo'], ['Drawer pays', 'Within 15 days of receiving the notice'], ['File the complaint', 'Within 1 month after the 15 days end']]} />
          <h2 id="faq">Questions people ask</h2>
          {faqs.map((f) => <div key={f.q} className="mt"><h3 className="h3" style={{ fontSize: 21 }}>{f.q}</h3><p className="mt-s">{f.a}</p></div>)}
          <Sources items={[['Negotiable Instruments Act, 1881 — India Code', 'https://www.indiacode.nic.in/']]} />
          <p className="note-soft">Read more in our <Link href="/criminal-law/cheque-bounce">cheque bounce cases</Link> page and the <Link href="/guides/cheque-bounce-case-timeline">cheque bounce timeline</Link> guide.</p>
        </article>
        <aside className="aside-sticky stack-l"><CtaCard advocate={advocateFor('criminal-law', 'cheque-bounce')} matter="Criminal" /></aside>
      </div>
    </>
  );
}
