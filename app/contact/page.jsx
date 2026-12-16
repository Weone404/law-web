import Breadcrumbs from '@/components/Breadcrumbs';
import EnquiryForm from '@/components/EnquiryForm';
import JsonLd from '@/components/JsonLd';
import { FIRM, addressLines, phoneDisplay, phoneE164, whatsappUrl } from '@/lib/firm';
import { meta } from '@/lib/seo';
import { breadcrumbNode, graph, webPageNode } from '@/lib/schema';

const T = 'Contact Legal Justice Group | Ask an Advocate';
const D = 'Contact Legal Justice Group: send your matter for an advocate to review, or reach the office by phone or WhatsApp. No obligation to go ahead.';
export const metadata = meta({ path: '/contact', title: T, description: D });

export default function Contact() {
  const crumbs = [{ name: 'Home', href: '/' }, { name: 'Contact', href: '/contact' }];
  const tel = phoneE164();
  const wa = whatsappUrl();
  const addr = addressLines();
  return (
    <>
      <JsonLd data={graph(webPageNode({ path: '/contact', name: T, description: D, type: 'ContactPage' }), breadcrumbNode(crumbs))} />
      <header className="page-head"><div className="wrap">
        <Breadcrumbs items={crumbs} />
        <h1 className="h1-page">Contact Legal Justice Group</h1>
        <p className="answer">Send your matter through the form and an advocate will review it and reply with your options, the likely timeline and fees. There is no obligation to go ahead.</p>
      </div></header>
      <section className="section">
        <div className="wrap grid-12" style={{ alignItems: 'start' }}>
          <div className="c-5 stack">
            <h2 className="h2" style={{ fontSize: 32 }}>Reach the office</h2>
            <dl className="facts">
              {addr.length > 0 && <div><dt>Office</dt><dd>{addr.map((l) => <span key={l} style={{ display: 'block' }}>{l}</span>)}<a className="link-u" style={{ display: 'inline-block', marginTop: 8 }} href={FIRM.googleBusinessProfile || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addr.join(', '))}`} target="_blank" rel="noopener noreferrer" data-event="directions_click">Get directions</a></dd></div>}
              {tel && <div><dt>Phone</dt><dd><a href={`tel:${tel}`} data-event="call_click">{phoneDisplay()}</a></dd></div>}
              {wa && <div><dt>WhatsApp</dt><dd><a href={wa} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click">Message on WhatsApp</a></dd></div>}
              {FIRM.email && <div><dt>Email</dt><dd><a href={`mailto:${FIRM.email}`}>{FIRM.email}</a></dd></div>}
              {FIRM.hours && <div><dt>Hours</dt><dd>{FIRM.hours}</dd></div>}
              {!addr.length && !tel && !FIRM.email && <div><dt>Enquiries</dt><dd>Use the form. Every request reaches the office directly.</dd></div>}
            </dl>
            <p className="small muted">In an emergency involving your safety, call 112. For online financial fraud, call 1930 or report at cybercrime.gov.in.</p>
          </div>
          <div className="c-off-7-6 card card-elev" id="enquiry"><EnquiryForm /></div>
        </div>
      </section>
    </>
  );
}
