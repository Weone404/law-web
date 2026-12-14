import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import { FIRM } from '@/lib/firm';
import { meta } from '@/lib/seo';
import { breadcrumbNode, graph, personNodes, webPageNode } from '@/lib/schema';

const T = 'Our Advocates | Legal Group, Delhi';
const D = 'Legal Group’s advocates in Delhi: names, Bar Council enrolment details, qualifications, practice areas and courts, as BCI rules permit.';
// Until real profiles are added in lib/firm.js, the page stays out of search results.
export const metadata = meta({ path: '/advocates', title: T, description: D, noindex: FIRM.advocates.length === 0 });

export default function Advocates() {
  const crumbs = [{ name: 'Home', href: '/' }, { name: 'Our advocates', href: '/advocates' }];
  return (
    <>
      <JsonLd data={graph(webPageNode({ path: '/advocates', name: T, description: D, type: 'ProfilePage' }), personNodes(), breadcrumbNode(crumbs))} />
      <header className="page-head"><div className="wrap">
        <Breadcrumbs items={crumbs} />
        <h1 className="h1-page">Our advocates</h1>
        <p className="answer">Under Bar Council of India rules, this page lists only factual particulars: each advocate’s name, enrolment number and date, State Bar Council, qualifications, areas of practice and the courts they appear in.</p>
      </div></header>
      <section className="section">
        <div className="wrap">
          {FIRM.advocates.length === 0 ? (
            <p className="lede">Advocate profiles will appear here once their details are verified. To speak to an advocate now, <Link href="/contact#enquiry">send a request for review</Link>.</p>
          ) : (
            <div className="stack-l">
              {FIRM.advocates.map((a) => (
                <article key={a.slug} id={a.slug} className="grid-12" style={{ alignItems: 'start' }}>
                  <div className="c-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {a.photo && <img src={a.photo} alt={`Portrait of ${a.name}`} width="400" height="500" loading="lazy" style={{ width: '100%', height: 'auto', aspectRatio: '4 / 5', objectFit: 'cover' }} />}
                  </div>
                  <div className="c-off-6-7 stack">
                    <h2 className="h2">{a.name}</h2>
                    <dl className="facts">
                      <div><dt>Enrolment</dt><dd>{a.enrolment}, {a.barCouncil}{a.enrolledYear ? `, ${a.enrolledYear}` : ''}</dd></div>
                      {a.qualifications && <div><dt>Qualifications</dt><dd>{a.qualifications}</dd></div>}
                      {a.practiceAreas?.length > 0 && <div><dt>Practice areas</dt><dd>{a.practiceAreas.join(', ')}</dd></div>}
                      {a.courts?.length > 0 && <div><dt>Courts</dt><dd>{a.courts.join(', ')}</dd></div>}
                    </dl>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
