import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/Breadcrumbs';
import Faq from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import { RowArrow } from '@/components/Icons';
import { CheckList, CtaCard, LawTable, MetaLine, Sources, Tldr, Toc } from '@/components/templates/Bits';
import { TOPICS, areaBySlug, topicBy, topicsOf } from '@/lib/content/practice';
import { guideBySlug } from '@/lib/content/guides';
import { lawBySlug } from '@/lib/content/laws';
import { INDIA_CODE } from '@/lib/site';
import { meta } from '@/lib/seo';
import { advocateFor } from '@/lib/firm';

const MATTER = { 'criminal-law': 'Criminal', 'family-law': 'Family', 'property-law': 'Property', 'civil-law': 'Civil' };
import { articleNode, breadcrumbNode, faqNode, graph, serviceNode, webPageNode } from '@/lib/schema';

export const dynamicParams = false;
export const generateStaticParams = () => TOPICS.map((t) => ({ area: t.area, topic: t.slug }));

export async function generateMetadata({ params }) {
  const { area, topic } = await params;
  const t = topicBy(area, topic);
  if (!t) return {};
  return meta({ path: `/${area}/${topic}`, title: t.metaTitle, description: t.metaDescription });
}

export default async function TopicPage({ params }) {
  const { area, topic } = await params;
  const t = topicBy(area, topic);
  if (!t) notFound();
  const a = areaBySlug(area);
  const path = `/${area}/${topic}`;
  const crumbs = [{ name: 'Home', href: '/' }, { name: a.name, href: `/${a.slug}` }, { name: t.name, href: path }];
  const laws = (t.related.laws || []).map(lawBySlug).filter(Boolean);
  const guides = (t.related.guides || []).map(guideBySlug).filter(Boolean);
  const siblings = topicsOf(area).filter((x) => x.slug !== t.slug);
  const toc = [['who', 'Who this is for'], ['law', 'What the law says'], ['process', 'How it works'], ['scope', 'What is included'], ['time', 'How long it takes'], ['documents', 'Documents to keep ready'], ['faq', 'Questions']];

  return (
    <>
      <JsonLd data={graph(
        webPageNode({ path, name: t.metaTitle, description: t.metaDescription, reviewed: true }),
        serviceNode({ path, name: t.h1, description: t.answer, area: a.name }),
        articleNode({ path, headline: t.h1, description: t.metaDescription }),
        breadcrumbNode(crumbs), faqNode(path, t.faqs),
      )} />
      <header className="page-head">
        <div className="wrap">
          <Breadcrumbs items={crumbs} />
          <h1 className="h1-page">{t.h1}</h1>
          <p className="answer">{t.answer}</p>
          <ul className="assure" aria-label="How we work">
            <li><span className="assure-i" aria-hidden="true">01</span><span><strong>Confidential</strong>What you share stays between you and the advocate.</span></li>
            <li><span className="assure-i" aria-hidden="true">02</span><span><strong>Options in writing</strong>Your choices, the likely timeline and fees, set out clearly.</span></li>
            <li><span className="assure-i" aria-hidden="true">03</span><span><strong>No obligation</strong>You decide whether to go ahead.</span></li>
          </ul>
          <MetaLine />
        </div>
      </header>

      <div className="wrap article">
        <article className="prose">
          <Tldr items={t.tldr} />

          <h2 id="who">Who is this for?</h2>
          <CheckList items={t.whoFor} />

          <h2 id="law">{t.lawHeading}</h2>
          {t.law.map((p) => <p key={p.slice(0, 30)}>{p}</p>)}
          <LawTable caption={`Key provisions: ${t.name.toLowerCase()}`} rows={t.lawTable} />

          <h2 id="process">How does the process work?</h2>
          <ol className="steps steps-light path" style={{ paddingLeft: 0 }}>
            {t.steps.map((s, i) => <li key={s.title} className="step"><p className="step-n" aria-hidden="true">{i + 1}</p><h3>{s.title}</h3><p>{s.text}</p></li>)}
          </ol>

          <h2 id="scope">What is included, and what is not?</h2>
          <div className="inc-grid">
            <div className="inc inc-yes"><p className="inc-k">Your advocate handles</p><h3>Included</h3><CheckList items={t.included} /></div>
            <div className="inc inc-no"><p className="inc-k">Outside this matter</p><h3>Not included</h3><CheckList items={t.notIncluded} negative /></div>
          </div>

          <h2 id="time">How long does it take?</h2>
          <p className="callout">{t.timeline}</p>

          <h2 id="documents">Which documents should you keep ready?</h2>
          <div className="docs-card"><CheckList items={t.documents} /></div>

          <h2 id="faq">Questions people ask</h2>
          <Faq items={t.faqs} openFirst={false} />

          {t.cases.length > 0 && (<><h2>Key judgments</h2><ul>{t.cases.map((c) => <li key={c}>{c}</li>)}</ul></>)}

          <Sources items={[['Statute text on India Code (Legislative Department, Government of India)', INDIA_CODE], ...laws.map((l) => [`${l.name} — Legal Justice Group guide`, `/laws/${l.slug}`])]} />
        </article>

        <aside className="aside-sticky stack-l">
          <CtaCard advocate={advocateFor(area, topic)} matter={MATTER[area]} />
          <Toc items={toc} />
        </aside>
      </div>

      <section className="section band-sand" aria-labelledby="related-h">
        <div className="wrap grid-12">
          <div className="c-4"><h2 id="related-h" className="h2">Related reading</h2></div>
          <ul className="c-off-6-7 rowlist">
            {guides.map((g) => <li key={g.slug}><Link href={`/guides/${g.slug}`} className="rowlink"><div><p className="tag">Guide</p><h3 className="h3" style={{ fontSize: 21, marginTop: 6 }}>{g.title}</h3></div><RowArrow /></Link></li>)}
            {siblings.slice(0, 3).map((s) => <li key={s.slug}><Link href={`/${area}/${s.slug}`} className="rowlink"><div><p className="tag">{a.name}</p><h3 className="h3" style={{ fontSize: 21, marginTop: 6 }}>{s.name}</h3></div><RowArrow /></Link></li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
