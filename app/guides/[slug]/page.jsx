import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import CrmGuideView from '@/components/templates/CrmGuideView';
import { crmPath, crmPost, crmPosts } from '@/lib/crm-blog';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import { RowArrow } from '@/components/Icons';
import { Assure, CtaCard, LawTable, MetaLine, Sources, Tldr, Toc } from '@/components/templates/Bits';
import { GUIDES, guideBySlug } from '@/lib/content/guides';
import { areaBySlug, topicBy } from '@/lib/content/practice';
import { lawBySlug } from '@/lib/content/laws';
import { meta } from '@/lib/seo';
import { advocateFor } from '@/lib/firm';
import { reviewOf } from '@/lib/reviews';

const MATTER = { 'criminal-law': 'Criminal', 'family-law': 'Family', 'property-law': 'Property', 'civil-law': 'Civil' };
import { articleNode, breadcrumbNode, graph, webPageNode } from '@/lib/schema';

// Guides approved in the CRM appear without a rebuild: unknown slugs are looked up there.
export const dynamicParams = true;
export const revalidate = 600; // picks up advocate sign-offs from the CRM
export async function generateStaticParams() {
  const crm = (await crmPosts()).filter((p) => p.lang === 'en').map((p) => p.slug);
  return [...new Set([...GUIDES.map((g) => g.slug), ...crm])].map((slug) => ({ slug }));
}

// A CRM post with the same address as a built-in guide is that guide's approved rewrite, so it wins.
async function fromCrm(slug) {
  const r = await crmPost(slug, 'en');
  if (r && 'redirect' in r) {
    if (r.redirect) permanentRedirect(crmPath(r.redirect, 'en'));
    return null;
  }
  return r;
}
const id = (h) => h.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const crm = await fromCrm(slug);
  if (crm) {
    // hreflang to the Hindi twin only once an advocate has reviewed the Hindi text (until then it is noindex).
    const hiOk = crm.pair_slug && (await reviewOf(crmPath(crm.slug, 'en'), 'hi'));
    return meta({ path: crmPath(crm.slug, 'en'), title: crm.title, description: crm.description, type: 'article', published: String(crm.published_at).slice(0, 10), modified: String(crm.updated_at).slice(0, 10), ...(hiOk ? { hiPath: crmPath(crm.pair_slug, 'hi') } : {}) });
  }
  const g = guideBySlug(slug);
  if (!g) return {};
  return meta({ path: `/guides/${slug}`, title: g.metaTitle, description: g.metaDescription, type: 'article', published: g.updated || '2026-12-14', modified: g.updated });
}

export default async function GuidePage({ params }) {
  const { slug } = await params;
  const crm = await fromCrm(slug);
  if (crm) return <CrmGuideView post={crm} lang="en" rev={await reviewOf(crmPath(crm.slug, 'en'))} />;
  const g = guideBySlug(slug);
  if (!g) notFound();
  const path = `/guides/${slug}`;
  const rev = await reviewOf(path);
  const area = areaBySlug(g.area);
  const crumbs = [{ name: 'Home', href: '/' }, { name: 'Legal guides', href: '/guides' }, { name: g.title, href: path }];
  const topics = g.related.topics.map(([a, t]) => topicBy(a, t)).filter(Boolean);
  const laws = g.related.laws.map(lawBySlug).filter(Boolean);

  return (
    <>
      <JsonLd data={graph(webPageNode({ path, name: g.metaTitle, description: g.metaDescription, reviewedBy: rev, updated: g.updated }), articleNode({ path, headline: g.title, description: g.metaDescription, published: g.updated, modified: g.updated }), breadcrumbNode(crumbs))} />
      <header className="page-head">
        <div className="wrap">
          <Breadcrumbs items={crumbs} />
          <p className="eyebrow" style={{ marginTop: 24 }}>{area.name}</p>
          <h1 className="h1-page" style={{ marginTop: 16 }}>{g.title}</h1>
          <p className="answer">{g.answer}</p>
          <Assure />
          <MetaLine updated={g.updated} reviewedBy={rev} />
        </div>
      </header>
      <div className="wrap article">
        <article className="prose">
          <Tldr items={g.tldr} />
          {g.sections.map((s, n) => (
            <section key={s.h2} aria-labelledby={id(s.h2)} className="g-sec">
              <p className="g-n" aria-hidden="true">{String(n + 1).padStart(2, '0')}</p>
              <h2 id={id(s.h2)}>{s.h2}</h2>
              <p className="key-answer">{s.answer}</p>
              {s.body.map((b) => <p key={b.slice(0, 30)} style={{ marginTop: 16 }}>{b}</p>)}
            </section>
          ))}
          {g.table && <LawTable caption={g.table.caption} head={g.table.head.filter(Boolean).length === g.table.head.length ? g.table.head : ['Point', ...g.table.head.slice(1)]} rows={g.table.rows} />}
          <Sources items={g.sources} />
          <p className="note-soft">This guide explains the law in general terms. It is not legal advice for your situation.</p>
        </article>
        <aside className="aside-sticky stack-l">
          <CtaCard advocate={advocateFor(g.related.topics[0]?.[0] || g.area, g.related.topics[0]?.[1] || null)} matter={MATTER[g.area]} />
          <Toc items={g.sections.map((s) => [id(s.h2), s.h2])} />
        </aside>
      </div>
      <section className="section band-sand" aria-labelledby="rel-h">
        <div className="wrap grid-12">
          <div className="c-4"><h2 id="rel-h" className="h2">Related</h2></div>
          <ul className="c-off-6-7 rowlist">
            {topics.map((t) => <li key={t.slug}><Link href={`/${t.area}/${t.slug}`} className="rowlink"><div><p className="tag">Practice</p><h3 className="h3" style={{ fontSize: 21, marginTop: 6 }}>{t.name}</h3></div><RowArrow /></Link></li>)}
            {laws.map((l) => <li key={l.slug}><Link href={`/laws/${l.slug}`} className="rowlink"><div><p className="tag">Law</p><h3 className="h3" style={{ fontSize: 21, marginTop: 6 }}>{l.name}</h3></div><RowArrow /></Link></li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
