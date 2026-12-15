export const SITE_URL = 'https://www.legalgroup.in';
export const BRAND = 'Legal Justice Group';
// Date the content set was last reviewed. Change it whenever pages are re-checked.
export const CONTENT_UPDATED = '2026-12-14';

export const NAV = [
  { href: '/practice-areas', label: 'Practice areas' },
  { href: '/guides', label: 'Legal guides' },
  { href: '/laws', label: 'Indian laws' },
  { href: '/advocates', label: 'Our advocates' },
  { href: '/contact', label: 'Contact' },
];

export const formatDate = (iso) => new Date(`${iso}T00:00:00+05:30`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });

export const INDIA_CODE = 'https://www.indiacode.nic.in/';
export const ECOURTS = 'https://services.ecourts.gov.in/';
export const DELHI_HC = 'https://delhihighcourt.nic.in/';
