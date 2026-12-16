// 301 map from the old site (Sep 2026, 260 sitemap URLs) to the rebuilt site.
// Every old URL lands on the closest page that answers the same need.

const LAW = {
  'ipc-1860': 'bharatiya-nyaya-sanhita', 'bns-2023': 'bharatiya-nyaya-sanhita', 'human-trafficking-bns': 'bharatiya-nyaya-sanhita',
  'crpc-1973': 'bharatiya-nagarik-suraksha-sanhita', 'bnss-2023': 'bharatiya-nagarik-suraksha-sanhita',
  'evidence-1872': 'bharatiya-sakshya-adhiniyam', 'bsa-2023': 'bharatiya-sakshya-adhiniyam',
  'negotiable-1881': 'negotiable-instruments-act',
  'constitution-1950': 'constitution-of-india',
  'hma-1955': 'hindu-marriage-act', 'sma-1954': 'special-marriage-act', 'dva-2005': 'protection-of-women-from-domestic-violence-act',
  'hsa-1956': 'hindu-succession-act', 'topa-1882': 'transfer-of-property-act', 'registration-1908': 'registration-act',
  'rera-2016': 'real-estate-regulation-act', 'specific-relief-1963': 'specific-relief-act', 'limitation-1963': 'limitation-act',
  'cpc-1908': 'code-of-civil-procedure', 'commercial-courts-2015': 'code-of-civil-procedure', 'cpa-2019': 'consumer-protection-act',
  'arbitration-1996': 'arbitration-and-conciliation-act', 'conciliation-1996': 'arbitration-and-conciliation-act',
  'it-2000': 'information-technology-act', 'ita-2000-sec66': 'information-technology-act', 'it-rules-2021': 'information-technology-act',
  'dpdp-2023': 'digital-personal-data-protection-act',
};

const BLOG = {
  'what-is-anticipatory-bail': '/criminal-law/anticipatory-bail',
  'how-to-file-an-fir-in-india': '/guides/how-to-file-an-fir-in-delhi',
  'how-to-respond-to-a-legal-notice': '/guides/how-to-reply-to-a-legal-notice',
  'what-happens-after-an-fir-is-filed': '/guides/what-happens-after-an-fir',
  'how-does-mutual-consent-divorce-work-in-india': '/guides/mutual-consent-divorce-process-delhi',
  'what-is-a-property-dispute': '/property-law/property-disputes',
  'how-to-file-a-consumer-complaint-in-india': '/guides/how-to-file-a-consumer-complaint-online',
  'what-is-a-writ-petition': '/guides/what-is-a-writ-petition',
  'what-is-a-civil-suit': '/civil-law/civil-suits',
  'what-is-rera': '/laws/real-estate-regulation-act',
};

const FAMILY = {
  'divorce-lawyer-delhi': 'divorce', 'mutual-divorce-lawyer-delhi': 'mutual-consent-divorce', 'child-custody-lawyer-delhi': 'child-custody',
  'maintenance-lawyer-delhi': 'maintenance', 'domestic-violence-lawyer-delhi': 'domestic-violence',
};

const FIXED = {
  '/services': '/practice-areas',
  '/services/criminal-law': '/criminal-law', '/services/family-law': '/family-law', '/services/property-law': '/property-law',
  '/services/civil-law': '/civil-law', '/services/constitutional-law': '/civil-law/writ-petitions', '/services/corporate-law': '/civil-law',
  '/services/cyber-law': '/laws/information-technology-act', '/services/consumer-law': '/civil-law/consumer-complaints', '/services/tax-law': '/practice-areas',
  '/services/criminal-law/criminal-lawyer-delhi': '/criminal-law', '/services/criminal-law/criminal-advocate-delhi': '/criminal-law',
  '/services/criminal-law/bail-lawyer-delhi': '/criminal-law/bail', '/services/criminal-law/fir-lawyer-delhi': '/criminal-law/fir-and-complaints',
  '/services/criminal-law/anticipatory-bail-advocate-delhi': '/criminal-law/anticipatory-bail',
  '/court-services': '/practice-areas', '/court-services/delhi-high-court-advocate': '/civil-law/writ-petitions',
  '/court-services/supreme-court-lawyer-delhi': '/civil-law/writ-petitions', '/court-services/district-court-lawyer-delhi': '/civil-law/civil-suits',
  '/court-services/litigation-lawyer-delhi': '/civil-law/civil-suits',
  '/corporate-law': '/civil-law', '/business-lawyer-delhi': '/civil-law', '/company-registration-lawyer-delhi': '/civil-law',
  '/contract-lawyer-delhi': '/civil-law/civil-suits', '/corporate-lawyer-delhi': '/civil-law',
  '/property-lawyer-delhi': '/property-law', '/property-dispute-lawyer-delhi': '/property-law/property-disputes',
  '/real-estate-lawyer-delhi': '/property-law/title-verification', '/property-registration-lawyer-delhi': '/property-law/registration-and-documentation',
  '/firm': '/about', '/students': '/laws', '/lawyers': '/advocates', '/locations': '/contact', '/sitemap': '/practice-areas',
  '/search': '/guides', '/legal-services': '/practice-areas', '/legal-guides': '/guides', '/blogs': '/guides',
};

export function buildRedirects() {
  const out = [];
  const add = (source, destination) => out.push({ source, destination, permanent: true });
  for (const [s, d] of Object.entries(FIXED)) add(s, d);
  for (const [o, n] of Object.entries(FAMILY)) { add(`/services/family-law/${o}`, `/family-law/${n}`); add(`/family-law/${o}`, `/family-law/${n}`); }
  for (const [o, n] of Object.entries(BLOG)) add(`/blogs/${o}`, n);
  for (const [o, n] of Object.entries(LAW)) add(`/laws/${o}`, `/laws/${n}`);
  add('/blogs/:slug*', '/guides');
  add('/legal-services/:slug*', '/practice-areas');
  add('/locations/:city*', '/contact');
  add('/services/lawyers-in-:city', '/');
  add('/services/:path*', '/practice-areas');
  add('/court-services/:path*', '/practice-areas');
  return out;
}

// Old /laws/<id> pages without a direct successor: handled in middleware-free way by the
// catch-all below, which must come after the specific law redirects.
export const OLD_LAW_IDS = 'afspa-1958 aicte-1987 air-1981 air-force-1950 anti-ragging-2009 apartment-ownership apmc arms-1959 army-1950 atomic-energy-1962 benami-1988 biological-diversity-2002 bis-2016 black-money-2015 bocw-1996 bonus-1965 br-1949 broadcast-bill-2023 caa-2019 cable-tv-1995 cara-2022 cert-in-2022 cinematograph-2023 citizenship-1955 clinical-est-2010 cmvr-1989 coal-mines-2015 coastal-regulation-zone code-ir-2020 code-osh-2020 code-ss-2020 code-wages-2019 companies-2013 competition-2002 contract-1872 contract-labour-1970 copyright-1957 critical-minerals-2023 customs-1962 defence-production-policy deposit-insurance-1961 depositories-1996 designs-2000 dicgc-1961 drt-1993 drugs-advert-1954 drugs-cosmetics-1940 e-waste-2022 easements-1882 ec-act-2001 eca-1955 electricity-2003 epa-1986 epf-1952 epidemic-1897 equal-remuneration-1976 esi-1948 explosives-1884 faceless-2020 farm-laws-repealed fco-1985 fcra-2010 fdi-policy fema-1999 foreign-universities-2023 foreigners-1946 forest-2023 fssa-2006 gi-1999 gratuity-1972 green-hydrogen-2023 gst-2017 gst-compensation-2017 hama-1956 ibc-2016 insecticides-1968 insurance-1938 interstate-migrant-1979 irda-1999 iso-2023 it-1961 jj-act-2015 larr-2013 legal-services-1987 lic-1956 llp-2008 lma-2009 lokpal-2013 mact maintenance-women-1986 maternity-1961 mca-1999 mediation-2023 mediation-act-2023 mental-healthcare-2017 mines-act-1952 mmdr-1957 motor-insurance msmed-2006 mtp-1971 mva-2019 naac-nba nabard-1981 nabard-agri navy-1957 ncte-1993 ndps-1985 nep-2020 ngt-2010 nmc-2020 nphce nyc-1960 oamdr-2002 official-secrets-1923 oilfields-1948 partnership-1932 passports-1967 patents-1970 pc-act-1988 pcma-2006 petroleum-1934 plastic-waste-2022 pmfby pmjay pmla-2002 pocso-2012 posh-2013 ppvfr-2001 prasar-bharati-1990 prp-2023 pss-2007 pwda-2016 rbi-1934 re-expansion rent-control rte-2009 rti-2005 sale-goods-1930 sarfaesi-2002 sc-st-1989 sebi-1992 seeds-1966 semiconductor-2000 sidbi-1989 stamp-1899 telecom-2023 trademarks-1999 trai-1997 transplantation-1994 triple-talaq-2019 uapa-1967 ugc-1956 vehicle-scrap-2021 visa-regime water-1974 whistle-2014 wpa-1972'.split(' ');

export function lawFallbacks() {
  return OLD_LAW_IDS.map((id) => ({ source: `/laws/${id}`, destination: '/laws', permanent: true }));
}
