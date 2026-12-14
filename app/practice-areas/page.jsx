import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import { RowArrow } from '@/components/Icons';
import { AREAS, topicsOf } from '@/lib/content/practice';
import { meta } from '@/lib/seo';
import { breadcrumbNode, graph, webPageNode } from '@/lib/schema';

const T = 'Practice Areas: Criminal, Family, Property, Civil | Legal Group';
const D = 'Legal Group practice areas in Delhi: criminal law, family law, property law and civil court work, with a plain-language page for each type of matter.';
export const metadata = meta({ path: '/practice-areas', title: 'Practice Areas | Legal Group, Delhi', description: D });

export default function PracticeAreas() {
  const crumbs = [{ name: 'Home', href: '/' }, { name: 'Practice areas', href: '/practice-areas' }];
  return (
    <>
      <JsonLd data={graph(webPageNode({ path: '/practice-areas', name: T, description: D, type: 'CollectionPage' }), breadcrumbNode(crumbs))} />
      <header className="page-head"><div className="wrap">
        <Breadcrumbs items={crumbs} />
        <h1 className="h1-page">Practice areas</h1>
        <p className="answer">Legal Group handles four kinds of matters in Delhi: criminal law, family law, property law, and civil court work. Each page below explains the law, the process, the documents you need and realistic timelines.</p>
      </div></header>
      {AREAS.map((a, i) => (
        <section key={a.slug} className="section" aria-labelledby={`a-${a.slug}`}>
          <div className="wrap grid-12">
            <div className="c-4 stack">
              <p className="num">{String(i + 1).padStart(2, '0')}</p>
              <h2 id={`a-${a.slug}`} className="h2"><Link href={`/${a.slug}`} style={{ textDecoration: 'none' }}>{a.name}</Link></h2>
              <p className="muted">{a.summary}</p>
              <Link href={`/${a.slug}`} className="link-u">Overview of {a.name.toLowerCase()}</Link>
            </div>
            <ul className="c-off-6-7 rowlist">
              {topicsOf(a.slug).map((t) => <li key={t.slug}><Link href={`/${a.slug}/${t.slug}`} className="rowlink"><div><h3 className="h3">{t.name}</h3><p>{t.metaDescription}</p></div><RowArrow /></Link></li>)}
            </ul>
          </div>
        </section>
      ))}
    </>
  );
}
