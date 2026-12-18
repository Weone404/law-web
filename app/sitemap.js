import { AREAS, TOPICS } from '@/lib/content/practice';
import { GUIDES } from '@/lib/content/guides';
import { LAWS } from '@/lib/content/laws';
import { hasProfiles } from '@/lib/advocates';
import { CONTENT_UPDATED, SITE_URL } from '@/lib/site';
import { HI_TOPICS } from '@/lib/content/hi/practice';
import { getReviews } from '@/lib/reviews';
import { crmPath, crmPosts } from '@/lib/crm-blog';

export const revalidate = 600;

// Only indexable pages. lastModified = the page's own "updated" date, else the date the content set was last reviewed.
const day = (d) => new Date(`${d || CONTENT_UPDATED}T00:00:00+05:30`);
export default async function sitemap() {
  const rv = await getReviews();
  const hiOk = Object.entries(HI_TOPICS).filter(([k, v]) => v.reviewed || rv.has(`/${k}|hi`));
  // Guides approved in the CRM. A rewrite of a built-in guide keeps that guide's one entry, with the rewrite's date.
  // Hindi CRM guides join only once an advocate has reviewed the Hindi text (keyed by the English twin's address).
  const crm = await crmPosts();
  const own = new Set(GUIDES.map((g) => g.slug));
  const crmEn = new Map(crm.filter((p) => p.lang === 'en').map((p) => [p.slug, p]));
  const crmNew = crm.filter((p) => p.lang === 'en' && !own.has(p.slug)).map((p) => [crmPath(p.slug), String(p.updated_at).slice(0, 10)]);
  const crmHi = crm.filter((p) => p.lang === 'hi' && rv.has(`${p.pair_slug ? crmPath(p.pair_slug) : crmPath(p.slug, 'hi')}|hi`))
    .map((p) => [crmPath(p.slug, 'hi'), String(p.updated_at).slice(0, 10)]);
  const pages = [
    ...['/', '/practice-areas', '/guides', '/laws', '/about', '/contact'].map((p) => [p]),
    ...(hasProfiles() ? [['/advocates']] : []),
    ...AREAS.map((a) => [`/${a.slug}`, a.updated]),
    ...TOPICS.map((t) => [`/${t.area}/${t.slug}`, t.updated]),
    ...GUIDES.map((g) => [`/guides/${g.slug}`, crmEn.has(g.slug) ? String(crmEn.get(g.slug).updated_at).slice(0, 10) : g.updated]),
    ...crmNew,
    ...crmHi,
    ...LAWS.map((l) => [`/laws/${l.slug}`, l.updated]),
    ['/tools', '2026-12-16'], ['/tools/ipc-to-bns-converter', '2026-12-16'], ['/tools/cheque-bounce-deadline-calculator', '2026-12-16'],
    // Hindi pages enter the sitemap only once reviewed (until then they are noindex).
    ...(hiOk.length ? [['/hi']] : []),
    ...hiOk.map(([k, v]) => [`/hi/${k}`, v.updated]),
    ...['/disclaimer', '/privacy-policy', '/terms-of-use'].map((p) => [p]),
  ];
  return pages.map(([p, d]) => ({ url: `${SITE_URL}${p === '/' ? '' : p}`, lastModified: day(d) }));
}
