// /content-index.json — every content page with its area, date, matter advocate and Hindi twin.
// Read nightly by the CRM (Website > Pages & content) to list pages for advocate review.
import { AREAS, TOPICS } from '@/lib/content/practice';
import { GUIDES } from '@/lib/content/guides';
import { LAWS } from '@/lib/content/laws';
import { HI_TOPICS } from '@/lib/content/hi/practice';
import { advocateFor } from '@/lib/firm';
import { CONTENT_UPDATED } from '@/lib/site';
import { crmPath, crmPosts } from '@/lib/crm-blog';

export const revalidate = 600; // includes guides approved in the CRM

export async function GET() {
  const own = new Set(GUIDES.map((g) => g.slug));
  const crm = await crmPosts();
  const hiOf = new Map(crm.filter((p) => p.lang === 'hi' && p.pair_slug).map((p) => [p.pair_slug, crmPath(p.slug, 'hi')]));
  const areaName = Object.fromEntries(AREAS.map((a) => [a.slug, a.name]));
  const pages = [
    ...AREAS.map((a) => ({ path: `/${a.slug}`, title: a.h1, area: a.name, type: 'Practice area', updated: a.updated || CONTENT_UPDATED, advocate: advocateFor(a.slug)?.slug || null })),
    ...TOPICS.map((t) => ({ path: `/${t.area}/${t.slug}`, title: t.h1, area: areaName[t.area], type: 'Matter page', updated: t.updated || CONTENT_UPDATED,
      advocate: advocateFor(t.area, t.slug)?.slug || null, hi_path: HI_TOPICS[`${t.area}/${t.slug}`] ? `/hi/${t.area}/${t.slug}` : null })),
    ...GUIDES.map((g) => ({ path: `/guides/${g.slug}`, title: g.title, area: areaName[g.area] || 'Guide', type: 'Guide', updated: g.updated || CONTENT_UPDATED, advocate: g.area ? advocateFor(g.area)?.slug || null : null })),
    ...crm.filter((p) => p.lang === 'en' && !own.has(p.slug)).map((p) => ({ path: crmPath(p.slug), title: p.title, area: 'Guide', type: 'Guide (CRM)',
      updated: String(p.updated_at).slice(0, 10), advocate: p.reviewer_slug || null, hi_path: hiOf.get(p.slug) || null })),
    ...LAWS.map((l) => ({ path: `/laws/${l.slug}`, title: l.name, area: 'Indian laws', type: 'Law explainer', updated: l.updated || CONTENT_UPDATED, advocate: null })),
  ];
  return Response.json({ site: 'legalgroup.in', generated: CONTENT_UPDATED, pages }, { headers: { 'Cache-Control': 'public, max-age=600' } });
}
