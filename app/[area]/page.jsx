import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/Breadcrumbs';
import Faq from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import { RowArrow } from '@/components/Icons';
import { CtaCard, MetaLine } from '@/components/templates/Bits';
import { AREAS, areaBySlug, topicsOf } from '@/lib/content/practice';
import { GUIDES } from '@/lib/content/guides';
import { lawBySlug } from '@/lib/content/laws';
import { meta } from '@/lib/seo';
import { advocateFor } from '@/lib/firm';
import { reviewOf } from '@/lib/reviews';

const MATTER = { 'criminal-law': 'Criminal', 'family-law': 'Family', 'property-law': 'Property', 'civil-law': 'Civil' };
import { breadcrumbNode, faqNode, graph, serviceNode, webPageNode } from '@/lib/schema';

export const dynamicParams = false;
export const revalidate = 600; // picks up advocate sign-offs from the CRM
export const generateStaticParams = () => AREAS.map((a) => ({ area: a.slug }));

export async function generateMetadata({ params }) {
  const { area } = await params;
  const a = areaBySlug(area);
  if (!a) return {};
  return meta({ path: `/${a.slug}`, title: a.metaTitle, description: a.metaDescription });
}

export default async function AreaPage({ params }) {
  const { area } = await params;
  const a = areaBySlug(area);
  if (!a) notFound();
  const path = `/${a.slug}`;
  const rev = await reviewOf(path);
  const topics = topicsOf(a.slug);
  const guides = GUIDES.filter((g) => g.area === a.slug);
  const crumbs = [{ name: 'Home', href: '/' }, { name: 'Practice areas', href: '/practice-areas' }, { name: a.name, href: path }];

  return (
    <>
      <JsonLd data={graph(webPageNode({ path, name: a.metaTitle, description: a.metaDescription, type: 'CollectionPage', reviewedBy: rev, updated: a.updated }), serviceNode({ path, name: a.h1, description: a.summary, area: a.name }), breadcrumbNode(crumbs), faqNode(path, a.faqs))} />
      <header className="page-head">
        <div className="wrap">
          <Breadcrumbs items={crumbs} />
          <h1 className="h1-page area-h1">{a.h1}</h1>
          <p className="answer">{a.answer}</p>
          <MetaLine updated={a.updated} reviewedBy={rev} />
        </div>
      </header>

      <div className="wrap article">
        <div className="stack-l">
          <div className="prose">{a.intro.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}</div>

          <section aria-labelledby="topics-h">
            <h2 id="topics-h" className="h2">Which {a.name.toLowerCase()} matters does Legal Justice Group handle?</h2>
            <ul className="rowlist mt-l">
              {topics.map((t) => (
                <li key={t.slug}><Link href={`${path}/${t.slug}`} className="rowlink"><div><h3 className="h3">{t.name}</h3><p>{t.answer.split('. ')[0]}.</p></div><RowArrow /></Link></li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="laws-h">
            <h2 id="laws-h" className="h2">Which laws apply?</h2>
            <ul className="cols-2 mt">
              {a.laws.map((s) => lawBySlug(s)).filter(Boolean).map((l) => (
                <li key={l.slug} style={{ listStyle: 'none' }}><Link href={`/laws/${l.slug}`} className="rowlink"><div><h3 className="h3" style={{ fontSize: 20 }}>{l.name}</h3></div><RowArrow /></Link></li>
              ))}
            </ul>
          </section>

          {guides.length > 0 && (
            <section aria-labelledby="guides-h">
              <h2 id="guides-h" className="h2">Guides on {a.name.toLowerCase()}</h2>
              <ul className="rowlist mt">
                {guides.map((g) => <li key={g.slug}><Link href={`/guides/${g.slug}`} className="rowlink"><div><h3 className="h3" style={{ fontSize: 21 }}>{g.title}</h3></div><RowArrow /></Link></li>)}
              </ul>
            </section>
          )}

          <section aria-labelledby="faq-h">
            <h2 id="faq-h" className="h2">Questions about {a.name.toLowerCase()}</h2>
            <div className="mt"><Faq items={a.faqs} /></div>
          </section>
        </div>
        <aside className="aside-sticky"><CtaCard advocate={advocateFor(a.slug, null)} matter={MATTER[a.slug]} /></aside>
      </div>
    </>
  );
}
