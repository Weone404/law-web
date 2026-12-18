import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import { RowArrow } from '@/components/Icons';
import { GUIDES } from '@/lib/content/guides';
import { AREAS } from '@/lib/content/practice';
import { meta } from '@/lib/seo';
import { crmPosts } from '@/lib/crm-blog';
import { breadcrumbNode, graph, webPageNode } from '@/lib/schema';

const T = 'Legal Guides in Plain Language | Legal Justice Group';
const D = 'Plain-language guides to Indian law: filing an FIR, bail, cheque bounce, mutual consent divorce, property title checks and consumer complaints.';
export const metadata = meta({ path: '/guides', title: T, description: D });

// New guides approved in the CRM join the list without a rebuild.
export const revalidate = 600;

export default async function Guides() {
  const own = new Set(GUIDES.map((g) => g.slug));
  const crm = (await crmPosts()).filter((p) => p.lang === 'en');
  const rewritten = new Map(crm.filter((p) => own.has(p.slug)).map((p) => [p.slug, p]));
  const latest = crm.filter((p) => !own.has(p.slug));
  const crumbs = [{ name: 'Home', href: '/' }, { name: 'Legal guides', href: '/guides' }];
  return (
    <>
      <JsonLd data={graph(webPageNode({ path: '/guides', name: T, description: D, type: 'CollectionPage' }), breadcrumbNode(crumbs))} />
      <header className="page-head"><div className="wrap">
        <Breadcrumbs items={crumbs} />
        <h1 className="h1-page">Legal guides</h1>
        <p className="answer">Short, sourced explanations of common legal questions in India. Each guide opens with a direct answer, cites the law it relies on and shows when it was last updated.</p>
      </div></header>
      {latest.length > 0 && (
        <section className="section" aria-labelledby="g-latest">
          <div className="wrap grid-12">
            <div className="c-4"><h2 id="g-latest" className="h2">Latest guides</h2></div>
            <ul className="c-off-6-7 rowlist">
              {latest.map((p) => <li key={p.slug}><Link href={`/guides/${p.slug}`} className="rowlink"><div><h3 className="h3">{p.title}</h3><p>{p.description}</p></div><RowArrow /></Link></li>)}
            </ul>
          </div>
        </section>
      )}
      {AREAS.map((a) => {
        const list = GUIDES.filter((g) => g.area === a.slug);
        if (!list.length) return null;
        return (
          <section key={a.slug} className="section" aria-labelledby={`g-${a.slug}`}>
            <div className="wrap grid-12">
              <div className="c-4"><h2 id={`g-${a.slug}`} className="h2">{a.name}</h2></div>
              <ul className="c-off-6-7 rowlist">
                {list.map((g) => { const r = rewritten.get(g.slug); return <li key={g.slug}><Link href={`/guides/${g.slug}`} className="rowlink"><div><h3 className="h3">{r?.title || g.title}</h3><p>{r?.description || g.metaDescription}</p></div><RowArrow /></Link></li>; })}
              </ul>
            </div>
          </section>
        );
      })}
    </>
  );
}
