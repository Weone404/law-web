import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { RowArrow } from '@/components/Icons';
import { Assure } from '@/components/templates/Bits';
import { HI_AREAS, HI_TOPICS } from '@/lib/content/hi/practice';
import { meta } from '@/lib/seo';
import { getReviews } from '@/lib/reviews';

// The Hindi hub stays out of Google until at least one Hindi page has been reviewed.
export const revalidate = 600;
export async function generateMetadata() {
  const rv = await getReviews();
  const any = Object.entries(HI_TOPICS).some(([k, t]) => t.reviewed || rv.has(`/${k}|hi`));
  return meta({ path: '/hi', title: 'हिंदी में क़ानूनी जानकारी | लीगल जस्टिस ग्रुप', description: 'ज़मानत, FIR, चेक बाउंस, साइबर फ़्रॉड और डिजिटल अरेस्ट स्कैम पर आसान हिंदी में क़ानूनी जानकारी, BNSS और BNS की धाराओं के साथ।', lang: 'hi', noindex: !any });
}

export default function HindiHome() {
  const groups = Object.keys(HI_AREAS).map((a) => [a, Object.entries(HI_TOPICS).filter(([k]) => k.startsWith(`${a}/`))]).filter(([, l]) => l.length);
  return (
    <div lang="hi-IN">
      <header className="page-head">
        <div className="wrap">
          <div className="head-row"><Breadcrumbs items={[{ name: 'होम', href: '/hi' }]} /><Link href="/" className="lang-switch" hrefLang="en-IN">Read in English</Link></div>
          <h1 className="h1-page">आपकी क़ानूनी समस्या, आसान हिंदी में</h1>
          <p className="answer">हर पेज बताता है कि क़ानून क्या कहता है, प्रक्रिया कैसे चलती है, कौन-से कागज़ तैयार रखें और कितना समय लगता है। धाराएँ नए क़ानूनों (BNS, BNSS, BSA) के हिसाब से हैं, और क़ानूनी शब्द कोष्ठक में अंग्रेज़ी में भी दिए गए हैं।</p>
          <Assure lang="hi" />
        </div>
      </header>
      {groups.map(([a, list]) => (
        <section key={a} id={a} className="section">
          <div className="wrap grid-12">
            <div className="c-4"><h2 className="h2 area-h1" style={{ fontSize: 28 }}>{HI_AREAS[a]}</h2></div>
            <ul className="c-off-6-7 rowlist">
              {list.map(([k, t]) => <li key={k}><Link href={`/hi/${k}`} className="rowlink"><div><h3 className="h3" style={{ fontSize: 21 }}>{t.h1}</h3><p className="tag" style={{ marginTop: 6 }}>{t.name}</p></div><RowArrow /></Link></li>)}
            </ul>
          </div>
        </section>
      ))}
    </div>
  );
}
