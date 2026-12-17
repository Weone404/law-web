import { AREAS, TOPICS } from '@/lib/content/practice';
import { GUIDES } from '@/lib/content/guides';
import { LAWS } from '@/lib/content/laws';
import { hasProfiles } from '@/lib/advocates';
import { CONTENT_UPDATED, SITE_URL } from '@/lib/site';
import { HI_TOPICS } from '@/lib/content/hi/practice';

// Only indexable pages. lastModified = the page's own "updated" date, else the date the content set was last reviewed.
const day = (d) => new Date(`${d || CONTENT_UPDATED}T00:00:00+05:30`);
export default function sitemap() {
  const pages = [
    ...['/', '/practice-areas', '/guides', '/laws', '/about', '/contact'].map((p) => [p]),
    ...(hasProfiles() ? [['/advocates']] : []),
    ...AREAS.map((a) => [`/${a.slug}`, a.updated]),
    ...TOPICS.map((t) => [`/${t.area}/${t.slug}`, t.updated]),
    ...GUIDES.map((g) => [`/guides/${g.slug}`, g.updated]),
    ...LAWS.map((l) => [`/laws/${l.slug}`, l.updated]),
    ['/tools', '2026-12-16'], ['/tools/ipc-to-bns-converter', '2026-12-16'], ['/tools/cheque-bounce-deadline-calculator', '2026-12-16'],
    // Hindi pages enter the sitemap only once reviewed (until then they are noindex).
    ...Object.entries(HI_TOPICS).filter(([, v]) => v.reviewed).map(([k, v]) => [`/hi/${k}`, v.updated]),
    ...['/disclaimer', '/privacy-policy', '/terms-of-use'].map((p) => [p]),
  ];
  return pages.map(([p, d]) => ({ url: `${SITE_URL}${p === '/' ? '' : p}`, lastModified: day(d) }));
}
