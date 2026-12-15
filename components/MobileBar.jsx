'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Chat, Phone } from './Icons';

// Fixed bar on phones and tablets. Call and WhatsApp appear only once the firm's number is set
// (passed from the layout, which reads lib/firm.js).
export default function MobileBar({ tel, wa }) {
  const home = usePathname() === '/';
  return (
    <nav className="mbar no-print" aria-label="Quick contact">
      {tel && <a href={`tel:${tel}`} data-event="call_click"><Phone />Call</a>}
      {wa && <a href={wa} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click"><Chat />WhatsApp</a>}
      <Link href={home ? '#enquiry' : '/contact#enquiry'} className="primary">{tel || wa ? 'Request review' : 'Request a review'}</Link>
    </nav>
  );
}
