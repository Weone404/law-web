// lib/firm.js — the ONLY place firm facts live.
//
// Fill these with real, verified details. Anything left as null is not shown anywhere on the site
// and is left out of the structured data, so nothing invented is ever published (Bar Council of
// India Rule 36 allows only factual particulars: name, address, phone, email, enrolment number and
// date, State Bar Council, qualifications and areas of practice).

export const FIRM = {
  name: 'Legal Justice Group',
  legalName: 'Legal Justice Group',
  alternateName: 'Legal Group',
  city: 'Delhi',
  address: {
    street: 'C-705, 1st Floor, Ramphal Chowk',
    locality: 'Dwarka Sector 7',
    region: 'Delhi',
    postalCode: '110077',
    country: 'IN',
  },
  geo: null,                  // { lat: 28.59, lng: 77.05 } — only if the office address is real
  phone: '9990845648',        // confirmed 15 Dec 2026 (shown as +91 99908 45648)
  whatsapp: null,             // 10 digits; defaults to phone when null
  email: null,                // e.g. 'contact@legalgroup.in'
  hours: null,                // e.g. 'Monday to Saturday, 10:00 am to 6:00 pm'
  hoursSpec: null,            // [{ days: ['Monday', ...], opens: '10:00', closes: '18:00' }]
  googleBusinessProfile: null,// public Google Maps URL of the verified profile
  sameAs: [],                 // other official profiles (LinkedIn page, etc.)
  courts: [],                 // courts the advocates actually appear in, e.g. ['Delhi High Court', 'Dwarka Courts']
  // The group of advocates, as confirmed by the firm (15 Dec 2026). Enrolment numbers are NOT to be published.
  // title: 'Senior Advocate' only for advocates designated as such.
  advocates: [
    { name: 'Senior Advocate Rajbir Singh Rana', slug: 'rajbir-singh-rana', title: 'Senior Advocate' },
    { name: 'Senior Advocate Ravinder Tomar', slug: 'ravinder-tomar', title: 'Senior Advocate' },
    { name: 'Advocate Nitin Rana', slug: 'nitin-rana' },
    { name: 'Advocate Rakesh Kumar', slug: 'rakesh-kumar' },
    { name: 'Advocate Nikhil Tomar', slug: 'nikhil-tomar' },
    { name: 'Advocate Meenu Kumari', slug: 'meenu-kumari' },
    // Optional fields, add only when confirmed:
    // {
    //   name: 'Adv. Full Name',
    //   slug: 'full-name',
    //   barCouncil: 'Bar Council of Delhi',
    //   enrolledYear: 2015,
    //   qualifications: 'B.A. LL.B. (Hons.), University of Delhi',
    //   courts: ['Delhi High Court'],
    //   photo: '/advocates/full-name.jpg',
    // },
  ],
  // Answers to the homepage questions. Leave null until the firm confirms them.
  // Which advocate a matter goes to. Area defaults, then topic-level overrides ('area/topic').
  // Family matters where women and children are most affected go to Advocate Meenu Kumari; High Court petitions
  // to the Senior Advocates. An advocate's practice areas on the site are derived from this list.
  assignments: {
    // Area defaults (hub pages, guides and law pages of that area)
    'criminal-law': 'nitin-rana',
    'family-law': 'meenu-kumari',
    'property-law': 'ravinder-tomar',
    'civil-law': 'rajbir-singh-rana',
    // Topic pages
    'criminal-law/bail': 'nitin-rana',
    'criminal-law/anticipatory-bail': 'nitin-rana',
    'criminal-law/fir-and-complaints': 'nitin-rana',
    'criminal-law/quashing-of-fir': 'rajbir-singh-rana',        // Delhi High Court petition
    'criminal-law/cheque-bounce': 'rakesh-kumar',
    'criminal-law/cyber-fraud': 'nitin-rana',
    'criminal-law/digital-arrest-scam': 'nitin-rana',
    'criminal-law/bank-account-frozen': 'rajbir-singh-rana',   // writ / release applications
    'family-law/divorce': 'nikhil-tomar',
    'family-law/mutual-consent-divorce': 'nikhil-tomar',
    'family-law/child-custody': 'meenu-kumari',
    'family-law/maintenance': 'meenu-kumari',
    'family-law/domestic-violence': 'meenu-kumari',
    'property-law/property-disputes': 'ravinder-tomar',
    'property-law/title-verification': 'ravinder-tomar',
    'property-law/registration-and-documentation': 'ravinder-tomar',
    'civil-law/writ-petitions': 'rajbir-singh-rana',            // Delhi High Court petition
    'civil-law/civil-suits': 'ravinder-tomar',
    'civil-law/legal-notice': 'rakesh-kumar',
    'civil-law/consumer-complaints': 'rakesh-kumar',
  },

  // Enquiry form "Type of matter" -> advocate named in the email alert.
  matterAdvocate: { Criminal: 'nitin-rana', Family: 'meenu-kumari', Property: 'ravinder-tomar', Civil: 'rakesh-kumar', Other: 'nitin-rana' },
  // Advocate who actually reviewed the guides. Set to an advocate's slug only once they have reviewed
  // the content; until then pages are credited to Legal Justice Group and no "Reviewed by" line is shown.
  contentReviewer: null,
  policies: {
    reviewFee: null,          // e.g. 'The first document review costs ₹X and is adjusted against fees if you go ahead.'
    onlineConsultation: null, // e.g. 'Yes. We hold consultations by video call for clients outside Delhi.'
  },
};

const digits = (v) => (v ? String(v).replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '') : '');

export const hasPhone = () => digits(FIRM.phone).length === 10;
export const phoneE164 = () => (hasPhone() ? `+91${digits(FIRM.phone)}` : null);
export const phoneDisplay = () => {
  const d = digits(FIRM.phone);
  return d.length === 10 ? `+91 ${d.slice(0, 5)} ${d.slice(5)}` : null;
};
export const whatsappUrl = (text = 'Hello, I would like to ask Legal Justice Group about a legal matter.') => {
  const d = digits(FIRM.whatsapp || FIRM.phone);
  return d.length === 10 ? `https://wa.me/91${d}?text=${encodeURIComponent(text)}` : null;
};
export const hasAddress = () => Boolean(FIRM.address.street && FIRM.address.postalCode);
export const addressLines = () => (hasAddress()
  ? [FIRM.address.street, [FIRM.address.locality, FIRM.address.region].filter(Boolean).join(', ') + ` ${FIRM.address.postalCode}`]
  : []);
export const leadAdvocate = () => FIRM.advocates[0] || null;
export const reviewer = () => FIRM.advocates.find((a) => a.slug === FIRM.contentReviewer) || null;
export const advocateFor = (area, topic) => {
  const slug = (topic && FIRM.assignments[`${area}/${topic}`]) || FIRM.assignments[area];
  return FIRM.advocates.find((a) => a.slug === slug) || null;
};
export const advocateNames = () => FIRM.advocates.map((a) => a.name);
export const firmCourts = () => (FIRM.courts.length ? FIRM.courts : [...new Set(FIRM.advocates.flatMap((a) => a.courts || []))]);
