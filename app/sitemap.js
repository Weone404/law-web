import { AREAS, TOPICS } from '@/lib/content/practice';
import { GUIDES } from '@/lib/content/guides';
import { LAWS } from '@/lib/content/laws';
import { hasAdvocateDetails } from '@/lib/firm';
import { CONTENT_UPDATED, SITE_URL } from '@/lib/site';

// Only indexable pages. lastModified = the date the content set was last reviewed.
export default function sitemap() {
  const at = new Date(`${CONTENT_UPDATED}T00:00:00+05:30`);
  const paths = [
    '/', '/practice-areas', '/guides', '/laws', '/about', '/contact',
    ...(hasAdvocateDetails() ? ['/advocates'] : []),
    ...AREAS.map((a) => `/${a.slug}`),
    ...TOPICS.map((t) => `/${t.area}/${t.slug}`),
    ...GUIDES.map((g) => `/guides/${g.slug}`),
    ...LAWS.map((l) => `/laws/${l.slug}`),
    '/disclaimer', '/privacy-policy', '/terms-of-use',
  ];
  return paths.map((p) => ({ url: `${SITE_URL}${p === '/' ? '' : p}`, lastModified: at }));
}
