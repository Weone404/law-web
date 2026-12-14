import Link from 'next/link';
import { FIRM, phoneDisplay, phoneE164 } from '@/lib/firm';

export default function TopBar() {
  const tel = phoneE164();
  return (
    <div className="topbar">
      <div className="wrap">
        <p>Information only, as required by the Bar Council of India. <Link href="/disclaimer">Disclaimer</Link></p>
        {(tel || FIRM.email) && (
          <p className="topbar-contact">
            {tel && <a href={`tel:${tel}`}>{phoneDisplay()}</a>}
            {FIRM.email && <a href={`mailto:${FIRM.email}`}>{FIRM.email}</a>}
          </p>
        )}
      </div>
    </div>
  );
}
