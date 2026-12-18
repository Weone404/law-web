import { timingSafeEqual } from 'node:crypto';
import { revalidatePath, revalidateTag } from 'next/cache';
import { CRM_BLOG_TAG } from '@/lib/crm-blog';

// Called by the CRM publisher the moment a guide goes live (or changes), so the page, the guides list and the
// sitemap refresh at once. Header x-revalidate-secret must equal CRM_REVALIDATE_SECRET (set in Vercel).
export async function POST(req) {
  const expected = process.env.CRM_REVALIDATE_SECRET || '';
  const given = req.headers.get('x-revalidate-secret') || '';
  const ok = expected.length >= 32 && given.length === expected.length && timingSafeEqual(Buffer.from(given), Buffer.from(expected));
  if (!ok) return Response.json({ ok: false }, { status: 401 });
  let paths = [];
  try {
    const body = await req.json();
    if (Array.isArray(body?.paths)) paths = body.paths.filter((p) => typeof p === 'string');
  } catch { /* no body: refresh the tag only */ }
  revalidateTag(CRM_BLOG_TAG, { expire: 0 }); // expire now: the next visit gets the new post
  const safe = paths.filter((p) => /^\/[a-z0-9/.-]{0,200}$/.test(p) && !p.includes('//') && !p.includes('..')).slice(0, 50);
  for (const p of safe) revalidatePath(p);
  return Response.json({ ok: true, revalidated: safe.length });
}
