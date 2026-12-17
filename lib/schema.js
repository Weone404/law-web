import { BRAND, CONTENT_UPDATED, SITE_URL } from './site';
import { FIRM, hasAddress, phoneE164, reviewer } from './firm';
import { advocatesWithMatters } from './advocates';

export const ORG_ID = `${SITE_URL}/#organization`;
export const SITE_ID = `${SITE_URL}/#website`;
export const personId = (slug) => `${SITE_URL}/advocates#${slug}`;

// Site-wide graph. Only facts present in lib/firm.js are included, so the markup always matches
// what the page shows.
export function siteGraph() {
  const org = {
    '@type': hasAddress() ? ['LegalService', 'Organization'] : 'Organization',
    '@id': ORG_ID,
    name: BRAND,
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: `${SITE_URL}/brand/seal-600.png`, width: 600, height: 600 }, image: `${SITE_URL}/brand/seal-600.png`,
    areaServed: { '@type': 'Country', name: 'India' },
    knowsAbout: ['Criminal law', 'Family law', 'Property law', 'Civil litigation'],
  };
  if (FIRM.legalName) org.legalName = FIRM.legalName;
  if (FIRM.alternateName) org.alternateName = FIRM.alternateName;
  if (phoneE164()) org.telephone = phoneE164();
  if (FIRM.email) org.email = FIRM.email;
  if (hasAddress()) {
    org.address = { '@type': 'PostalAddress', streetAddress: FIRM.address.street, addressLocality: FIRM.address.locality || 'Delhi', addressRegion: FIRM.address.region, postalCode: FIRM.address.postalCode, addressCountry: 'IN' };
    if (FIRM.geo) org.geo = { '@type': 'GeoCoordinates', latitude: FIRM.geo.lat, longitude: FIRM.geo.lng };
    if (FIRM.hoursSpec) org.openingHoursSpecification = FIRM.hoursSpec.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes }));
  }
  const same = [FIRM.googleBusinessProfile, ...FIRM.sameAs].filter(Boolean);
  if (same.length) org.sameAs = same;
  if (FIRM.advocates.length) org.employee = FIRM.advocates.map((a) => ({ '@id': personId(a.slug) }));
  return [
    org,
    { '@type': 'WebSite', '@id': SITE_ID, url: SITE_URL, name: BRAND, alternateName: FIRM.alternateName || undefined, inLanguage: 'en-IN', publisher: { '@id': ORG_ID } },
  ];
}

export function personNodes() {
  return advocatesWithMatters().map((a) => ({
    '@type': 'Person', '@id': personId(a.slug), name: a.name.replace(/^(Senior )?Advocate /, ''), honorificPrefix: a.title === 'Senior Advocate' ? 'Sr. Adv.' : 'Adv.', jobTitle: a.title || 'Advocate', worksFor: { '@id': ORG_ID },
    ...(a.qualifications ? { description: a.qualifications } : {}),
    ...(a.barCouncil ? { memberOf: { '@type': 'Organization', name: a.barCouncil } } : {}),
    ...(a.matters.length ? { knowsAbout: a.matters.map((m) => m.name) } : {}),
    url: `${SITE_URL}/advocates#${a.slug}`,
  }));
}

export function breadcrumbNode(items) {
  return { '@type': 'BreadcrumbList', itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${SITE_URL}${it.href === '/' ? '' : it.href}` })) };
}

export function webPageNode({ path, name, description, type = 'WebPage', about, reviewed = false, reviewedBy = null, updated = CONTENT_UPDATED, lang = 'en-IN' }) {
  const lead = reviewedBy || (reviewed ? reviewer() : null);
  return { ...(lead ? { reviewedBy: { '@id': personId(lead.slug) }, lastReviewed: lead.reviewedAt || updated } : {}), '@type': type, '@id': `${SITE_URL}${path}#webpage`, url: `${SITE_URL}${path}`, name, description, inLanguage: lang, isPartOf: { '@id': SITE_ID }, dateModified: updated, ...(about ? { about } : {}) };
}

export function articleNode({ path, headline, description, published = CONTENT_UPDATED, modified = CONTENT_UPDATED }) {
  const lead = reviewer();
  return {
    '@type': 'Article', '@id': `${SITE_URL}${path}#article`, headline, description, inLanguage: 'en-IN',
    mainEntityOfPage: { '@id': `${SITE_URL}${path}#webpage` }, datePublished: published, dateModified: modified,
    author: lead ? { '@id': personId(lead.slug) } : { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
  };
}

export function serviceNode({ path, name, description, area }) {
  return { '@type': 'Service', '@id': `${SITE_URL}${path}#service`, name, description, serviceType: area, provider: { '@id': ORG_ID }, areaServed: { '@type': 'Country', name: 'India' }, url: `${SITE_URL}${path}` };
}

export function faqNode(path, faqs) {
  return { '@type': 'FAQPage', '@id': `${SITE_URL}${path}#faq`, mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
}

export const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes.flat().filter(Boolean) });
