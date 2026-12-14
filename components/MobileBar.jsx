import Link from 'next/link';
import { phoneE164, whatsappUrl } from '@/lib/firm';
import { Chat, Phone } from './Icons';

// Fixed bar on phones and tablets. Call and WhatsApp appear only once the firm's number is set.
export default function MobileBar() {
  const tel = phoneE164();
  const wa = whatsappUrl();
  return (
    <nav className="mbar no-print" aria-label="Quick contact">
      {tel && <a href={`tel:${tel}`} data-event="call_click"><Phone />Call</a>}
      {wa && <a href={wa} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click"><Chat />WhatsApp</a>}
      <Link href="/contact#enquiry" className="primary">Request a review</Link>
    </nav>
  );
}
