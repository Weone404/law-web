import { notFound } from 'next/navigation';
import TopicView from '@/components/templates/TopicView';
import { TOPICS, areaBySlug, topicBy, topicsOf } from '@/lib/content/practice';
import { guideBySlug } from '@/lib/content/guides';
import { lawBySlug } from '@/lib/content/laws';
import { hiTopic } from '@/lib/content/hi/practice';
import { meta } from '@/lib/seo';
import { advocateFor } from '@/lib/firm';
import { reviewOf } from '@/lib/reviews';

export const dynamicParams = false;
export const revalidate = 600; // picks up advocate sign-offs from the CRM
export const generateStaticParams = () => TOPICS.map((t) => ({ area: t.area, topic: t.slug }));

export async function generateMetadata({ params }) {
  const { area, topic } = await params;
  const t = topicBy(area, topic);
  if (!t) return {};
  const hi = hiTopic(area, topic);
  const hiOk = hi && (hi.reviewed || (await reviewOf(`/${area}/${topic}`, 'hi')));
  return meta({ path: `/${area}/${topic}`, title: t.metaTitle, description: t.metaDescription, hiPath: hiOk ? `/hi/${area}/${topic}` : null });
}

export default async function TopicPage({ params }) {
  const { area, topic } = await params;
  const t = topicBy(area, topic);
  if (!t) notFound();
  const a = areaBySlug(area);
  const path = `/${area}/${topic}`;
  const crumbs = [{ name: 'Home', href: '/' }, { name: a.name, href: `/${a.slug}` }, { name: t.name, href: path }];
  const laws = (t.related.laws || []).map(lawBySlug).filter(Boolean);
  const guides = (t.related.guides || []).map(guideBySlug).filter(Boolean).map((g) => ({ href: `/guides/${g.slug}`, title: g.title }));
  const siblings = topicsOf(area).filter((x) => x.slug !== t.slug).slice(0, 3).map((s) => ({ href: `/${area}/${s.slug}`, title: s.name, tag: a.name }));
  const hi = hiTopic(area, topic);
  return <TopicView t={t} base={t} area={a} path={path} crumbs={crumbs} advocate={advocateFor(area, topic)} laws={laws} guides={guides} siblings={siblings} altHref={hi ? `/hi${path}` : null} reviewedBy={await reviewOf(path, 'en')} />;
}
