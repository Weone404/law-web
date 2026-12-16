import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import { FIRM } from '@/lib/firm';
import { advocatesWithMatters, hasProfiles } from '@/lib/advocates';
import { meta } from '@/lib/seo';
import { breadcrumbNode, graph, personNodes, webPageNode } from '@/lib/schema';

const T = 'Our Advocates | Legal Justice Group';
const D = 'The advocates of Legal Justice Group, including Senior Advocates Rajbir Singh Rana and Ravinder Tomar, for criminal, family, property and civil cases.';
// Names alone make a thin page: it stays out of search results until profile details are added in lib/firm.js.
export const metadata = meta({ path: '/advocates', title: T, description: D, noindex: !hasProfiles() });

export default function Advocates() {
  const crumbs = [{ name: 'Home', href: '/' }, { name: 'Our advocates', href: '/advocates' }];
  return (
    <>
      <JsonLd data={graph(webPageNode({ path: '/advocates', name: T, description: D, type: 'ProfilePage' }), personNodes(), breadcrumbNode(crumbs))} />
      <header className="page-head"><div className="wrap">
        <Breadcrumbs items={crumbs} />
        <h1 className="h1-page">Our advocates</h1>
        <p className="answer">{FIRM.advocates.length ? `Legal Justice Group is a group of ${["","one","two","three","four","five","six","seven","eight","nine","ten"][FIRM.advocates.length] || FIRM.advocates.length} advocates: ${FIRM.advocates.slice(0, -1).map((a) => a.name).join(", ")} and ${FIRM.advocates.at(-1).name}. In line with Bar Council of India rules, this page gives only factual particulars.` : 'In line with Bar Council of India rules, this page gives only factual particulars about Legal Justice Group’s advocates.'}</p>
      </div></header>
      <section className="section">
        <div className="wrap">
          {FIRM.advocates.length === 0 ? (
            <p className="lede">Advocate profiles will appear here once their details are verified. To speak to an advocate now, <Link href="/contact#enquiry">send a request for review</Link>.</p>
          ) : (
            <ul className="tiles" style={{ listStyle: 'none' }}>
              {advocatesWithMatters().map((a) => (
                <li key={a.slug} id={a.slug} className="card" style={{ scrollMarginTop: 120 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {a.photo && <img src={a.photo} alt={`Portrait of ${a.name}`} width="400" height="500" loading="lazy" style={{ width: '100%', height: 'auto', aspectRatio: '4 / 5', objectFit: 'cover', marginBottom: 20 }} />}
                  {a.title && <p className="tag">{a.title}</p>}
                  <h2 className="h3" style={{ marginTop: a.title ? 8 : 0 }}>{a.name}</h2>
                  {(a.matters.length > 0 || a.courts?.length > 0 || a.qualifications || a.barCouncil) && (
                    <dl className="facts mt">
                      {a.matters.length > 0 && <div><dt>Matters</dt><dd>{a.matters.map((m, i) => <span key={m.href}>{i > 0 && ', '}<Link href={m.href}>{m.name}</Link></span>)}</dd></div>}
                      {a.courts?.length > 0 && <div><dt>Courts</dt><dd>{a.courts.join(', ')}</dd></div>}
                      {a.qualifications && <div><dt>Qualifications</dt><dd>{a.qualifications}</dd></div>}
                      {a.barCouncil && <div><dt>Bar Council</dt><dd>{a.barCouncil}{a.enrolledYear ? `, enrolled ${a.enrolledYear}` : ''}</dd></div>}
                    </dl>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
