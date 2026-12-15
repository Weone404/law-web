import Breadcrumbs from '@/components/Breadcrumbs';
import { meta } from '@/lib/seo';

export const metadata = meta({ path: '/disclaimer', title: 'Disclaimer | Legal Justice Group', description: 'The Bar Council of India disclaimer for the Legal Justice Group website: information only, no solicitation, and no advocate–client relationship.' });

export default function Disclaimer() {
  return (
    <>
      <header className="page-head"><div className="wrap">
        <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Disclaimer', href: '/disclaimer' }]} />
        <h1 className="h1-page">Disclaimer</h1>
      </div></header>
      <div className="wrap article"><div className="prose">
        <p>The Bar Council of India does not permit advocates to solicit work or advertise in any manner. By accessing this website, you acknowledge and confirm that you are seeking information relating to Legal Justice Group of your own accord and that there has been no form of solicitation, advertisement or inducement by Legal Justice Group or any of its members.</p>
        <p>The content of this website is for general information only. It should not be treated as legal advice or as a substitute for advice from an advocate on your specific facts. Reading this website, or contacting Legal Justice Group through it, does not create an advocate–client relationship.</p>
        <p>While care is taken to keep the information accurate and current, laws and their interpretation change. Legal Justice Group is not liable for any action taken on the basis of the content of this website. Links to external websites are provided for convenience; Legal Justice Group is not responsible for their content.</p>
        <p>Information you send through this website is not treated as confidential or privileged until an advocate–client relationship has been formally established.</p>
      </div></div>
    </>
  );
}
