import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/Breadcrumbs';
import Faq from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import { RowArrow } from '@/components/Icons';
import { Assure, CtaCard, LawTable, MetaLine, Sources } from '@/components/templates/Bits';
import { LAWS, lawBySlug } from '@/lib/content/laws';
import { topicBy } from '@/lib/content/practice';
import { INDIA_CODE } from '@/lib/site';
import { meta } from '@/lib/seo';
import { advocateFor } from '@/lib/firm';
import { reviewOf } from '@/lib/reviews';

const MATTER = { 'criminal-law': 'Criminal', 'family-law': 'Family', 'property-law': 'Property', 'civil-law': 'Civil' };
import { articleNode, breadcrumbNode, faqNode, graph, webPageNode } from '@/lib/schema';

export const dynamicParams = false;
export const revalidate = 600; // picks up advocate sign-offs from the CRM
export const generateStaticParams = () => LAWS.map((l) => ({ slug: l.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const l = lawBySlug(slug);
  if (!l) return {};
  return meta({ path: `/laws/${slug}`, title: l.metaTitle, description: l.metaDescription, type: 'article', published: '2026-12-14' });
}

export default async function LawPage({ params }) {
  const { slug } = await params;
  const l = lawBySlug(slug);
  if (!l) notFound();
  const path = `/laws/${slug}`;
  const rev = await reviewOf(path);
  const crumbs = [{ name: 'Home', href: '/' }, { name: 'Indian laws', href: '/laws' }, { name: l.short, href: path }];
  const topics = l.topics.map(([a, t]) => topicBy(a, t)).filter(Boolean);
  const about = { '@type': 'Legislation', name: l.name, legislationJurisdiction: 'IN', alternateName: l.short };

  return (
    <>
      <JsonLd data={graph(webPageNode({ path, name: l.metaTitle, description: l.metaDescription, about, reviewedBy: rev, updated: l.updated }), articleNode({ path, headline: l.name, description: l.metaDescription, modified: l.updated }), breadcrumbNode(crumbs), faqNode(path, l.faqs))} />
      <header className="page-head">
        <div className="wrap">
          <Breadcrumbs items={crumbs} />
          <h1 className="h1-page">{l.name}</h1>
          <p className="answer">{l.answer}</p>
          <Assure />
          <MetaLine updated={l.updated} reviewedBy={rev} />
        </div>
      </header>
      <div className="wrap article">
        <article className="prose">
          <dl className="facts facts-card">
            <div><dt>Short name</dt><dd>{l.short}</dd></div>
            <div><dt>Status</dt><dd>{l.status}</dd></div>
          </dl>
          {l.tool && <p className="tool-callout"><Link href={l.tool[0]}>{l.tool[1]}</Link><span>Free tool</span></p>}
          <h2>Which sections matter most?</h2>
          <LawTable caption={`Key sections of the ${l.name}`} rows={l.sections} />
          <h2>What should you know in practice?</h2>
          <ol className="points">{l.points.map((p) => <li key={p.slice(0, 30)}>{p}</li>)}</ol>
          <h2>Questions</h2>
          <Faq items={l.faqs} openFirst={false} />
          <Sources items={[[`${l.name} — full text on India Code (Legislative Department, Government of India)`, INDIA_CODE]]} />
          <p className="note-soft">A summary for general information. Always read the current text of the statute and any amendments before relying on it.</p>
        </article>
        <aside className="aside-sticky stack-l"><CtaCard advocate={advocateFor(l.topics[0]?.[0] || l.area, l.topics[0]?.[1] || null)} matter={MATTER[l.area]} /></aside>
      </div>
      {topics.length > 0 && (
        <section className="section band-sand" aria-labelledby="rel-h">
          <div className="wrap grid-12">
            <div className="c-4"><h2 id="rel-h" className="h2">Where this law comes up</h2></div>
            <ul className="c-off-6-7 rowlist">
              {topics.map((t) => <li key={t.slug}><Link href={`/${t.area}/${t.slug}`} className="rowlink"><div><h3 className="h3" style={{ fontSize: 21 }}>{t.name}</h3></div><RowArrow /></Link></li>)}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
