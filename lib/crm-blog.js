import { REVIEWS_API } from '@/lib/site';

// Guides written by the CRM's blog agent and approved in the CRM (Website › Blogs).
// Read on the server with the CRM's publishable key, through read-only functions that return only this site's
// live posts. Cached for an hour; the CRM calls /api/crm-revalidate the moment a post goes live, so it shows
// at once. If the CRM cannot be reached, the site simply shows its own guides, never an error.
export const CRM_BLOG_TAG = 'crm-blog';
const HOST = 'legalgroup.in';
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

async function call(fn, args) {
  try {
    const res = await fetch(`${REVIEWS_API.url}/rest/v1/rpc/${fn}`, {
      method: 'POST',
      headers: { apikey: REVIEWS_API.key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_host: HOST, ...args }),
      next: { revalidate: 3600, tags: [CRM_BLOG_TAG] },
      signal: AbortSignal.timeout(5000),
    });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

/** Every live CRM post (English and Hindi), newest first. */
export async function crmPosts() {
  const rows = await call('pub_blog_list', {});
  return Array.isArray(rows) ? rows.filter((r) => SLUG.test(r.slug) && (r.lang === 'en' || r.lang === 'hi')) : [];
}

/** One live post, { redirect } when its address moved, or null. */
export async function crmPost(slug, lang = 'en') {
  if (!SLUG.test(slug)) return null;
  const row = await call('pub_blog_post', { p_slug: slug, p_lang: lang });
  if (!row || typeof row !== 'object') return null;
  if ('redirect' in row) return { redirect: row.redirect && SLUG.test(row.redirect) ? row.redirect : null };
  return row;
}

export const crmPath = (slug, lang = 'en') => `${lang === 'hi' ? '/hi' : ''}/guides/${slug}`;
export const isoDay = (ts) => String(ts || '').slice(0, 10);

export const crmFaqs = (post) => (post.faqs || [])
  .map((f) => ({ q: String(f.q ?? f.question ?? '').trim(), a: String(f.a ?? f.answer ?? '').trim() }))
  .filter((f) => f.q && f.a);

// Only official sources with a real https address are listed.
export const crmSources = (post) => (post.sources || [])
  .map((s) => [String(s.title || s.label || s.url || '').trim(), String(s.url || '').trim()])
  .filter(([label, url]) => label && /^https:\/\//.test(url));
