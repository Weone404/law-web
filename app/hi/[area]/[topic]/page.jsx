import { notFound } from 'next/navigation';
import TopicView from '@/components/templates/TopicView';
import { areaBySlug, topicBy } from '@/lib/content/practice';
import { lawBySlug } from '@/lib/content/laws';
import { HI_AREAS, HI_TOPICS, hiTopic } from '@/lib/content/hi/practice';
import { meta } from '@/lib/seo';
import { advocateFor } from '@/lib/firm';
import { reviewOf } from '@/lib/reviews';

export const dynamicParams = false;
export const revalidate = 600; // opens to Google once an advocate marks the Hindi text reviewed in the CRM
export const generateStaticParams = () => Object.keys(HI_TOPICS).map((k) => { const [area, topic] = k.split('/'); return { area, topic }; });

export async function generateMetadata({ params }) {
  const { area, topic } = await params;
  const t = hiTopic(area, topic);
  if (!t) return {};
  // Hindi pages stay out of Google until an advocate has reviewed the Hindi text.
  const ok = t.reviewed || Boolean(await reviewOf(`/${area}/${topic}`, 'hi'));
  return meta({ path: `/hi/${area}/${topic}`, title: t.metaTitle, description: t.metaDescription, lang: 'hi', enPath: `/${area}/${topic}`, noindex: !ok });
}

export default async function HiTopicPage({ params }) {
  const { area, topic } = await params;
  const t = hiTopic(area, topic);
  const en = topicBy(area, topic);
  if (!t || !en) notFound();
  const a = areaBySlug(area);
  const path = `/hi/${area}/${topic}`;
  const crumbs = [{ name: 'होम', href: '/hi' }, { name: HI_AREAS[area], href: `/hi#${area}` }, { name: t.name, href: path }];
  const laws = (en.related.laws || []).map(lawBySlug).filter(Boolean);
  const siblings = Object.entries(HI_TOPICS).filter(([k]) => k.startsWith(`${area}/`) && k !== `${area}/${topic}`).slice(0, 4)
    .map(([k, v]) => ({ href: `/hi/${k}`, title: v.name, tag: HI_AREAS[area] }));
  const rev = await reviewOf(`/${area}/${topic}`, 'hi');
  return <TopicView t={t} base={en} area={a} lang="hi" path={path} crumbs={crumbs} advocate={advocateFor(area, topic)} laws={laws} siblings={siblings} altHref={`/${area}/${topic}`} schema={Boolean(t.reviewed || rev)} reviewedBy={rev} />;
}
