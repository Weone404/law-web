import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import Faq from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import { RowArrow } from '@/components/Icons';
import { Assure, CheckList, CtaCard, LawTable, MetaLine, Sources, Tldr, Toc } from '@/components/templates/Bits';
import { INDIA_CODE } from '@/lib/site';
import { UI } from '@/lib/i18n';
import { articleNode, breadcrumbNode, faqNode, graph, serviceNode, webPageNode } from '@/lib/schema';

const MATTER = { 'criminal-law': 'Criminal', 'family-law': 'Family', 'property-law': 'Property', 'civil-law': 'Civil' };

// One template for a matter page in English or Hindi. `t` holds the page text; `base` holds shared facts
// (area, slug, tool link) from the English record.
export default function TopicView({ t, base, area, lang = 'en', path, crumbs, advocate, laws = [], guides = [], siblings = [], altHref = null, schema = true, reviewedBy = null }) {
  const L = UI[lang];
  const tool = t.tool || base.tool;
  return (
    <div lang={lang === 'hi' ? 'hi-IN' : undefined}>
      {schema && <JsonLd data={graph(
        webPageNode({ path, name: t.metaTitle, description: t.metaDescription, reviewedBy, updated: t.updated, lang: lang === 'hi' ? 'hi-IN' : 'en-IN' }),
        serviceNode({ path, name: t.h1, description: t.answer, area: area.name }),
        articleNode({ path, headline: t.h1, description: t.metaDescription, published: t.updated, modified: t.updated }),
        breadcrumbNode(crumbs), faqNode(path, t.faqs),
      )} />}
      <header className="page-head">
        <div className="wrap">
          <div className="head-row"><Breadcrumbs items={crumbs} />{altHref && <Link href={altHref} className="lang-switch" hrefLang={lang === 'hi' ? 'en-IN' : 'hi-IN'}>{L.switchTo}</Link>}</div>
          <h1 className="h1-page">{t.h1}</h1>
          <p className="answer">{t.answer}</p>
          <Assure lang={lang} />
          <MetaLine updated={t.updated} lang={lang} reviewedBy={reviewedBy} />
        </div>
      </header>

      <div className="wrap article">
        <article className="prose">
          <Tldr items={t.tldr} lang={lang} />
          {tool && <p className="tool-callout"><Link href={tool[0]}>{tool[1]}</Link><span>{L.freeTool}</span></p>}
          <h2 id="who">{L.who}</h2>
          <CheckList items={t.whoFor} />

          <h2 id="law">{t.lawHeading}</h2>
          {t.law.map((p) => <p key={p.slice(0, 30)}>{p}</p>)}
          <LawTable caption={`${L.keyProvisions}: ${lang === 'hi' ? t.name : t.name.toLowerCase()}`} rows={t.lawTable} head={[L.section, L.covers]} />

          <h2 id="process">{L.process}</h2>
          <ol className="steps steps-light path" style={{ paddingLeft: 0 }}>
            {t.steps.map((s, i) => <li key={s.title} className="step"><p className="step-n" aria-hidden="true">{i + 1}</p><h3>{s.title}</h3><p>{s.text}</p></li>)}
          </ol>

          <h2 id="scope">{L.scope}</h2>
          <div className="inc-grid">
            <div className="inc inc-yes"><p className="inc-k">{L.handles}</p><h3>{L.included}</h3><CheckList items={t.included} /></div>
            <div className="inc inc-no"><p className="inc-k">{L.outside}</p><h3>{L.notIncluded}</h3><CheckList items={t.notIncluded} negative /></div>
          </div>

          <h2 id="time">{L.time}</h2>
          <p className="callout">{t.timeline}</p>

          <h2 id="documents">{L.documents}</h2>
          <div className="docs-card"><CheckList items={t.documents} /></div>

          <h2 id="faq">{L.faq}</h2>
          <Faq items={t.faqs} openFirst={false} />

          {t.cases.length > 0 && (<><h2>{L.judgments}</h2><ul>{t.cases.map((c) => <li key={c}>{c}</li>)}</ul></>)}

          <Sources lang={lang} items={[[L.statute, INDIA_CODE], ...laws.map((l) => [`${l.name} — Legal Justice Group`, `/laws/${l.slug}`])]} />
        </article>

        <aside className="aside-sticky stack-l">
          <CtaCard advocate={advocate} matter={MATTER[area.slug]} lang={lang} />
          <Toc items={L.toc} label={L.onThisPage} />
        </aside>
      </div>

      {(guides.length > 0 || siblings.length > 0) && (
        <section className="section band-sand" aria-labelledby="related-h">
          <div className="wrap grid-12">
            <div className="c-4"><h2 id="related-h" className="h2">{L.related}</h2></div>
            <ul className="c-off-6-7 rowlist">
              {guides.map((g) => <li key={g.href}><Link href={g.href} className="rowlink"><div><p className="tag">{g.tag || L.guide}</p><h3 className="h3" style={{ fontSize: 21, marginTop: 6 }}>{g.title}</h3></div><RowArrow /></Link></li>)}
              {siblings.map((s) => <li key={s.href}><Link href={s.href} className="rowlink"><div><p className="tag">{s.tag}</p><h3 className="h3" style={{ fontSize: 21, marginTop: 6 }}>{s.title}</h3></div><RowArrow /></Link></li>)}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
}
