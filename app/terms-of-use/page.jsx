import Breadcrumbs from '@/components/Breadcrumbs';
import { meta } from '@/lib/seo';

export const metadata = meta({ path: '/terms-of-use', title: 'Terms of Use | Legal Justice Group', description: 'Terms for using the Legal Justice Group website: information only, no legal advice, limits on accuracy, intellectual property and the governing law.' });

export default function Terms() {
  return (
    <>
      <header className="page-head"><div className="wrap">
        <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Terms of use', href: '/terms-of-use' }]} />
        <h1 className="h1-page">Terms of use</h1>
      </div></header>
      <div className="wrap article"><div className="prose">
        <p>By using this website you agree to these terms. If you do not agree, please do not use the website.</p>
        <h2>Information only</h2>
        <p>Content on this website is general information about Indian law and about Legal Justice Group. It is not legal advice and does not create an advocate–client relationship. Read the <a href="/disclaimer">disclaimer</a>.</p>
        <h2>Accuracy</h2>
        <p>We review the content periodically and show the date of the last review on each page, but the law changes and we cannot guarantee that every page is complete or current at all times.</p>
        <h2>Intellectual property</h2>
        <p>The text and design of this website belong to Legal Justice Group. You may quote short passages with a link to the page; you may not copy the website or substantial parts of it.</p>
        <h2>Governing law</h2>
        <p>These terms are governed by the laws of India, and courts in Delhi have jurisdiction.</p>
      </div></div>
    </>
  );
}
