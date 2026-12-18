import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import Faq from '@/components/Faq';
import Markdown, { mdHeadings } from '@/components/templates/Markdown';
import { Assure, CtaCard, Sources, Toc } from '@/components/templates/Bits';
import { FIRM } from '@/lib/firm';
import { HI_ADVOCATES, UI, formatDateHi } from '@/lib/i18n';
import { SITE_URL, formatDate } from '@/lib/site';
import { ORG_ID, breadcrumbNode, faqNode, graph, personId, webPageNode } from '@/lib/schema';
import { crmFaqs, crmPath, crmSources, isoDay } from '@/lib/crm-blog';

const NOTE = {
  en: 'This guide explains the law in general terms. It is not legal advice for your situation.',
  hi: 'यह गाइड क़ानून को सामान्य शब्दों में समझाती है। यह आपकी स्थिति के लिए क़ानूनी सलाह नहीं है।',
};

/**
 * A guide approved in the CRM, in the same layout as the site's own guides.
 * "Reviewed by" appears only after an advocate signs the page off in the CRM (rev); otherwise the byline is the
 * firm. FAQ schema covers only the questions shown on the page. No location is named and nothing solicits work.
 */
export default function CrmGuideView({ post, lang = 'en', rev = null, schema = true }) {
  const L = UI[lang];
  const path = crmPath(post.slug, lang);
  const faqs = crmFaqs(post);
  const sources = crmSources(post);
  const published = isoDay(post.published_at);
  const updated = isoDay(post.updated_at) || published;
  const fmt = lang === 'hi' ? formatDateHi : formatDate;
  const advocate = FIRM.advocates.find((a) => a.slug === post.reviewer_slug) || null;
  const revName = rev && (lang === 'hi' ? HI_ADVOCATES[rev.slug] || rev.name : rev.name);
  const other = post.pair_slug ? crmPath(post.pair_slug, lang === 'en' ? 'hi' : 'en') : null;
  const crumbs = lang === 'hi'
    ? [{ name: L.home, href: '/hi' }, { name: L.guide, href: path }]
    : [{ name: 'Home', href: '/' }, { name: 'Legal guides', href: '/guides' }, { name: post.title, href: path }];
  if (lang === 'hi') crumbs[1].name = post.title;
  const toc = [...mdHeadings(post.body_md), ...(faqs.length ? [['faq', L.faq]] : [])];
  const article = {
    '@type': 'Article', '@id': `${SITE_URL}${path}#article`, headline: post.title, description: post.description,
    inLanguage: lang === 'hi' ? 'hi-IN' : 'en-IN', mainEntityOfPage: { '@id': `${SITE_URL}${path}#webpage` },
    datePublished: published, dateModified: updated,
    author: rev ? { '@id': personId(rev.slug) } : { '@id': ORG_ID }, publisher: { '@id': ORG_ID },
  };

  return (
    <div lang={lang === 'hi' ? 'hi-IN' : undefined}>
      {schema && <JsonLd data={graph(webPageNode({ path, name: post.title, description: post.description, reviewedBy: rev, updated, lang: lang === 'hi' ? 'hi-IN' : 'en-IN' }), article, breadcrumbNode(crumbs), faqs.length ? faqNode(path, faqs) : null)} />}
      <header className="page-head">
        <div className="wrap">
          <Breadcrumbs items={crumbs} />
          <p className="eyebrow" style={{ marginTop: 24 }}>{L.guide}</p>
          <h1 className="h1-page" style={{ marginTop: 16 }}>{post.h1 || post.title}</h1>
          <p className="answer">{post.description}</p>
          <Assure lang={lang} />
          <p className="meta-line">
            <span>{L.lastUpdated} <time dateTime={updated}>{fmt(updated)}</time></span>
            {rev ? <span>{L.reviewedBy}: <Link href="/advocates">{revName}</Link></span> : <span>{L.byFirm}</span>}
            {other && <span><Link href={other} hrefLang={lang === 'hi' ? 'en-IN' : 'hi-IN'} lang={lang === 'hi' ? 'en' : 'hi'}>{L.switchTo}</Link></span>}
          </p>
        </div>
      </header>
      <div className="wrap article">
        <article className="prose">
          <Markdown md={post.body_md} />
          {faqs.length > 0 && (
            <section aria-labelledby="faq" className="g-sec">
              <h2 id="faq">{L.faq}</h2>
              <Faq items={faqs} />
            </section>
          )}
          <Sources items={sources} lang={lang} />
          <p className="note-soft">{NOTE[lang]}</p>
        </article>
        <aside className="aside-sticky stack-l">
          <CtaCard advocate={advocate} lang={lang} />
          {toc.length > 1 && <Toc items={toc} label={L.onThisPage} />}
        </aside>
      </div>
    </div>
  );
}
