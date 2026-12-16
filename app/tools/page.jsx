import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import { RowArrow } from '@/components/Icons';
import { meta } from '@/lib/seo';
import { breadcrumbNode, graph, webPageNode } from '@/lib/schema';

const path = '/tools';
const title = 'Free Legal Tools: IPC to BNS and Cheque Bounce Dates';
const description = 'Free tools from Legal Justice Group: convert IPC, CrPC and Evidence Act sections to the new laws, and work out cheque bounce deadlines under Section 138.';
export const metadata = meta({ path, title, description });
const TOOLS = [
  { href: '/tools/ipc-to-bns-converter', name: 'IPC to BNS converter', text: 'Find the new section for any IPC, CrPC or Evidence Act section, from the official NCRB tables.' },
  { href: '/tools/cheque-bounce-deadline-calculator', name: 'Cheque bounce deadline calculator', text: 'Enter three dates and see every Section 138 deadline, from the notice to the last day to file.' },
];

export default function ToolsPage() {
  const crumbs = [{ name: 'Home', href: '/' }, { name: 'Tools', href: path }];
  return (
    <>
      <JsonLd data={graph(webPageNode({ path, name: title, description, type: 'CollectionPage' }), breadcrumbNode(crumbs))} />
      <header className="page-head">
        <div className="wrap">
          <Breadcrumbs items={crumbs} />
          <h1 className="h1-page">Legal tools</h1>
          <p className="answer">Two free tools for the questions people ask most after the new criminal laws: which section replaced the old one, and which cheque bounce deadline applies to you.</p>
        </div>
      </header>
      <section className="section">
        <div className="wrap grid-12">
          <div className="c-4"><h2 className="h2">Tools</h2></div>
          <ul className="c-off-6-7 rowlist">
            {TOOLS.map((t) => <li key={t.href}><Link href={t.href} className="rowlink"><div><h3 className="h3">{t.name}</h3><p>{t.text}</p></div><RowArrow /></Link></li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
