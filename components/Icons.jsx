export const Arrow = ({ size = 16, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke={color} strokeWidth="1.5" /></svg>
);
export const RowArrow = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" /></svg>
);
export const Check = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none"><path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="2" /></svg>
);
export const Cross = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" /></svg>
);
export const Phone = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg>
);
export const Chat = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none"><path d="M4 20l1.3-3.9A8 8 0 1112 20a8 8 0 01-4-1.1L4 20z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg>
);
export const Monogram = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true"><rect x="1" y="1" width="38" height="38" fill="none" stroke="currentColor" strokeWidth="1.5" /><text x="20" y="26" textAnchor="middle" fontFamily="var(--font-serif)" fontSize="17" fill="currentColor">LG</text></svg>
);
export const Search = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="none"><circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.6" /><path d="M16 16l4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
);
export const Tick = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" fill="none"><path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const Seal = ({ size = 46, src = '/brand/seal-96.webp', alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={src} width={size} height={size} alt={alt} decoding="async" />
);
