import { notFound, permanentRedirect } from 'next/navigation';
import CrmGuideView from '@/components/templates/CrmGuideView';
import { crmPath, crmPost, crmPosts } from '@/lib/crm-blog';
import { meta } from '@/lib/seo';
import { reviewOf } from '@/lib/reviews';

// Hindi guides approved in the CRM. Like every Hindi page on this site, they stay out of Google (noindex, no schema,
// not in the sitemap) until an advocate marks the Hindi text reviewed in the CRM.
export const dynamicParams = true;
export const revalidate = 600;
export async function generateStaticParams() {
  return (await crmPosts()).filter((p) => p.lang === 'hi').map((p) => ({ slug: p.slug }));
}

async function load(slug) {
  const r = await crmPost(slug, 'hi');
  if (r && 'redirect' in r) {
    if (r.redirect) permanentRedirect(crmPath(r.redirect, 'hi'));
    return null;
  }
  return r;
}

// Hindi sign-offs are stored against the English twin's address (as for the other Hindi pages).
const reviewKey = (post) => (post.pair_slug ? crmPath(post.pair_slug, 'en') : crmPath(post.slug, 'hi'));

export async function generateMetadata({ params }) {
  const post = await load((await params).slug);
  if (!post) return {};
  const rev = await reviewOf(reviewKey(post), 'hi');
  return meta({ path: crmPath(post.slug, 'hi'), title: post.title, description: post.description, type: 'article', lang: 'hi', noindex: !rev,
    published: String(post.published_at).slice(0, 10), modified: String(post.updated_at).slice(0, 10), ...(post.pair_slug ? { enPath: crmPath(post.pair_slug, 'en') } : {}) });
}

export default async function HiCrmGuide({ params }) {
  const post = await load((await params).slug);
  if (!post) notFound();
  const rev = await reviewOf(reviewKey(post), 'hi');
  return <CrmGuideView post={post} lang="hi" rev={rev} schema={Boolean(rev)} />;
}
