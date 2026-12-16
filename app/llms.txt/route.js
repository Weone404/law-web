import { AREAS, TOPICS } from '@/lib/content/practice';
import { GUIDES } from '@/lib/content/guides';
import { LAWS } from '@/lib/content/laws';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

export function GET() {
  const line = (title, path, note) => `- [${title}](${SITE_URL}${path}): ${note}`;
  const body = [
    '# Legal Justice Group',
    '',
    '> Legal Justice Group (also called Legal Group) is a law practice for criminal, family, property and civil matters. This site explains Indian law in plain language, citing statutes (India Code) and Supreme Court judgments, and shows a last-updated date on every page. It is information, not legal advice.',
    '',
    '## Practice areas',
    ...AREAS.map((a) => line(a.h1, `/${a.slug}`, a.summary)),
    '',
    '## Practice topics',
    ...TOPICS.map((t) => line(t.h1, `/${t.area}/${t.slug}`, t.metaDescription)),
    '',
    '## Guides',
    ...GUIDES.map((g) => line(g.title, `/guides/${g.slug}`, g.metaDescription)),
    '',
    '## Indian laws',
    ...LAWS.map((l) => line(l.name, `/laws/${l.slug}`, l.metaDescription)),
    '',
    '## Optional',
    line('Disclaimer', '/disclaimer', 'Bar Council of India disclaimer'),
    line('Contact', '/contact', 'How to reach the firm'),
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=86400' } });
}
