import Link from 'next/link';
import { FIRM, addressLines, phoneDisplay, phoneE164 } from '@/lib/firm';
import { AREAS } from '@/lib/content/practice';
import { CONTENT_UPDATED, formatDate } from '@/lib/site';
import { Seal } from './Icons';

export default function Footer() {
  const tel = phoneE164();
  const addr = addressLines();
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <div className="footer-brand"><Seal size={64} src="/brand/seal-192.webp" /><p>Legal Justice Group<small>Law · Rights · Justice</small></p></div>
          <address style={{ fontStyle: 'normal', marginTop: 18 }}>
            {addr.length ? addr.map((l) => <span key={l} style={{ display: 'block' }}>{l}</span>) : null}
            {tel && <a href={`tel:${tel}`} style={{ display: 'block' }}>{phoneDisplay()}</a>}
            {FIRM.email && <a href={`mailto:${FIRM.email}`} style={{ display: 'block' }}>{FIRM.email}</a>}
            {FIRM.hours && <span style={{ display: 'block' }}>{FIRM.hours}</span>}
          </address>
        </div>
        <nav aria-label="Practice areas">
          <h2>Practice</h2>
          <ul>{AREAS.map((a) => <li key={a.slug}><Link href={`/${a.slug}`}>{a.name}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Firm">
          <h2>Firm</h2>
          <ul>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/advocates">Advocates</Link></li>
            <li><Link href="/guides">Legal guides</Link></li>
            <li><Link href="/tools">Legal tools</Link></li>
            <li><Link href="/laws">Indian laws</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </nav>
        <div>
          <h2>Disclaimer</h2>
          <p>The Bar Council of India does not permit advocates to solicit work or advertise. This website gives information about Legal Justice Group and Indian law only. Nothing here is legal advice or creates an advocate–client relationship. <Link href="/disclaimer" style={{ textDecoration: 'underline', color: 'var(--gold-light)' }}>Full disclaimer</Link></p>
        </div>
      </div>
      <div className="wrap footer-base">
        <span>© {new Date(`${CONTENT_UPDATED}T00:00:00Z`).getUTCFullYear()} Legal Justice Group · Content last reviewed {formatDate(CONTENT_UPDATED)}</span>
        <span><Link href="/privacy-policy">Privacy</Link> · <Link href="/terms-of-use">Terms</Link> · <Link href="/disclaimer">Disclaimer</Link></span>
      </div>
    </footer>
  );
}
