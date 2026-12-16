import { BRAND, SITE_URL } from './site';

// Titles are written in full (≤ 60 characters) by the content files, so the layout uses no template.
export function meta({ path, title, description, type = 'website', noindex = false, published, modified }) {
  const url = new URL(path || '/', SITE_URL).toString().replace(/\/$/, path === '/' ? '/' : '');
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    openGraph: {
      type, url, siteName: BRAND, locale: 'en_IN', title, description,
      ...(type === 'article' && published ? { publishedTime: published, modifiedTime: modified || published } : {}),
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}
