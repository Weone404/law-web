import Breadcrumbs from '@/components/Breadcrumbs';
import { FIRM } from '@/lib/firm';
import { CONTENT_UPDATED, formatDate } from '@/lib/site';
import { meta } from '@/lib/seo';

export const metadata = meta({ path: '/privacy-policy', title: 'Privacy Notice | Legal Justice Group', description: 'How Legal Justice Group uses personal data from its enquiry form under the Digital Personal Data Protection Act, 2023, and how to use your rights.' });

export default function Privacy() {
  const contact = FIRM.email ? <a href={`mailto:${FIRM.email}`}>{FIRM.email}</a> : 'the contact form on this website';
  return (
    <>
      <header className="page-head"><div className="wrap">
        <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Privacy notice', href: '/privacy-policy' }]} />
        <h1 className="h1-page">Privacy notice</h1>
        <p className="meta-line">Last updated {formatDate(CONTENT_UPDATED)}</p>
      </div></header>
      <div className="wrap article"><div className="prose">
        <h2>Who is responsible for your data?</h2>
        <p>Legal Justice Group is the data fiduciary for personal data collected through this website, under the Digital Personal Data Protection Act, 2023.</p>
        <h2>What data do we collect, and why?</h2>
        <p>When you send an enquiry, we collect your name, mobile number, the type of matter, and, if you choose to give them, your email address and a short description. We use this only to reply to your enquiry and to arrange a consultation if you ask for one. We also record the page you sent it from and any campaign tags in the link, so we know how people find us.</p>
        <p>We use Google Analytics to understand how the website is used. It collects information such as pages visited and device type. It does not receive the details you type into the form.</p>
        <h2>What is the legal basis?</h2>
        <p>Your consent, given by ticking the box on the form. You can withdraw consent at any time; withdrawing does not affect anything done before.</p>
        <h2>Who processes your data?</h2>
        <p>Enquiries are stored in our client management system, hosted by Supabase, and may be sent to our office by email through Resend. These providers process data only on our instructions. We do not sell personal data.</p>
        <h2>How long do we keep it?</h2>
        <p>We keep enquiry details for as long as needed to respond and for our records, and delete them when no longer needed or when you ask us to, unless the law requires us to keep them.</p>
        <h2>What are your rights?</h2>
        <p>You can ask to access, correct or erase your personal data, nominate someone to exercise your rights, and raise a grievance. Contact us at {contact}. If you are not satisfied with our response, you can complain to the Data Protection Board of India.</p>
        <h2>Please do not send confidential details</h2>
        <p>The enquiry form is for a short description only. Please do not send confidential documents or sensitive details until an advocate has agreed to act for you.</p>
      </div></div>
    </>
  );
}
