import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import { RowArrow } from '@/components/Icons';
import { LAWS } from '@/lib/content/laws';
import { AREAS } from '@/lib/content/practice';
import { meta } from '@/lib/seo';
import { breadcrumbNode, graph, webPageNode } from '@/lib/schema';

const T = 'Indian Laws Explained: BNS, BNSS, HMA and More | Legal Group';
const D = 'Guides to the Indian laws behind everyday disputes: the new criminal laws, marriage and family laws, property, consumer and civil procedure.';
export const metadata = meta({ path: '/laws', title: 'Indian Laws Explained | Legal Group', description: D });

export default function Laws() {
  const crumbs = [{ name: 'Home', href: '/' }, { name: 'Indian laws', href: '/laws' }];
  return (
    <>
      <JsonLd data={graph(webPageNode({ path: '/laws', name: T, description: D, type: 'CollectionPage' }), breadcrumbNode(crumbs))} />
      <header className="page-head"><div className="wrap">
        <Breadcrumbs items={crumbs} />
        <h1 className="h1-page">Indian laws explained</h1>
        <p className="answer">Summaries of {LAWS.length} Indian laws that come up most often in criminal, family, property and civil matters, with the key sections, recent changes and links to the official text. The IPC, CrPC and Evidence Act were replaced on 1 July 2024 by the BNS, BNSS and BSA.</p>
      </div></header>
      {AREAS.map((a) => {
        const list = LAWS.filter((l) => l.area === a.slug);
        if (!list.length) return null;
        return (
          <section key={a.slug} className="section" aria-labelledby={`l-${a.slug}`}>
            <div className="wrap grid-12">
              <div className="c-4"><h2 id={`l-${a.slug}`} className="h2">{a.name}</h2></div>
              <ul className="c-off-6-7 rowlist">
                {list.map((l) => <li key={l.slug}><Link href={`/laws/${l.slug}`} className="rowlink"><div><h3 className="h3">{l.name}</h3><p>{l.answer.split('. ')[0]}.</p></div><RowArrow /></Link></li>)}
              </ul>
            </div>
          </section>
        );
      })}
    </>
  );
}
