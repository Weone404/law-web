import { FIRM } from '@/lib/firm';
import { REVIEWS_API } from '@/lib/site';

// Advocate sign-offs from the CRM ("Mark reviewed" on Website > Pages & content). Cached for 10 minutes.
// If the CRM cannot be reached the site behaves as if nothing is reviewed: firm byline, Hindi pages stay noindex.
export const REVIEW_REVALIDATE = 600;

export async function getReviews() {
  try {
    const res = await fetch(`${REVIEWS_API.url}/rest/v1/rpc/pub_web_reviews`, {
      method: 'POST',
      headers: { apikey: REVIEWS_API.key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_host: 'legalgroup.in' }),
      next: { revalidate: REVIEW_REVALIDATE, tags: ['reviews'] },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return new Map();
    const rows = await res.json();
    return new Map((Array.isArray(rows) ? rows : []).map((r) => [`${r.path}|${r.lang}`, r]));
  } catch {
    return new Map();
  }
}

// The advocate who signed off this page in this language, or null.
export async function reviewOf(path, lang = 'en') {
  const r = (await getReviews()).get(`${path}|${lang}`);
  if (!r) return null;
  const adv = FIRM.advocates.find((a) => a.slug === r.reviewer);
  return adv ? { ...adv, reviewedAt: String(r.at || '').slice(0, 10) } : null;
}
