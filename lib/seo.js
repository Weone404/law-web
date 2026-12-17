import { BRAND, SITE_URL } from './site';

// Titles are written in full (≤ 60 characters) by the content files, so the layout uses no template.
export function meta({ path, title, description, type = 'website', noindex = false, published, modified, lang = 'en', hiPath = null, enPath = null }) {
  const url = new URL(path || '/', SITE_URL).toString().replace(/\/$/, path === '/' ? '/' : '');
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      // hreflang pairs only between indexable pages: an English page lists its Hindi twin once the Hindi text is reviewed.
      ...(hiPath ? { languages: { 'en-IN': url, 'hi-IN': new URL(hiPath, SITE_URL).toString(), 'x-default': url } } : {}),
      ...(lang === 'hi' && enPath && !noindex ? { languages: { 'hi-IN': url, 'en-IN': new URL(enPath, SITE_URL).toString(), 'x-default': new URL(enPath, SITE_URL).toString() } } : {}),
    },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    openGraph: {
      type, url, siteName: BRAND, locale: lang === 'hi' ? 'hi_IN' : 'en_IN', title, description,
      ...(type === 'article' && published ? { publishedTime: published, modifiedTime: modified || published } : {}),
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}
