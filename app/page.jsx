import Link from 'next/link';
import EnquiryForm from '@/components/EnquiryForm';
import Faq from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import { Arrow, RowArrow } from '@/components/Icons';
import { AREAS } from '@/lib/content/practice';
import { GUIDES } from '@/lib/content/guides';
import { FIRM, firmCourts, leadAdvocate } from '@/lib/firm';
import { meta } from '@/lib/seo';
import { faqNode, graph, personNodes, webPageNode } from '@/lib/schema';

const TITLE = 'Legal Group | Advocates in Delhi for Criminal & Family Law';
const DESC = 'Legal Group is a Delhi law practice for criminal, family, property and civil matters. Read plain-language guides or ask an advocate to review.';
export const metadata = meta({ path: '/', title: TITLE, description: DESC });

function homeFaqs() {
  const list = [];
  if (FIRM.policies.reviewFee) list.push({ q: 'Is there a fee for the first review?', a: FIRM.policies.reviewFee });
  const courts = firmCourts();
  if (courts.length) list.push({ q: 'Which courts does Legal Group appear in?', a: `Legal Group’s advocates appear in ${courts.join(', ')}.` });
  if (FIRM.policies.onlineConsultation) list.push({ q: 'Can I consult online from outside Delhi?', a: FIRM.policies.onlineConsultation });
  list.push(
    { q: 'Which law applies to a crime committed before July 2024?', a: 'The Indian Penal Code applies to offences committed before 1 July 2024, and cases already pending on that date continue under the CrPC. New offences fall under the Bharatiya Nyaya Sanhita and the Bharatiya Nagarik Suraksha Sanhita.' },
    { q: 'Do I need a lawyer for a consumer complaint?', a: 'No. You can file a consumer complaint yourself, including online on e-Daakhil. A lawyer helps with drafting, evidence and harder cases such as builder delays or insurance disputes.' },
    { q: 'What should I bring to a first consultation?', a: 'Bring every document connected to the matter, such as the FIR, notice, court order, agreement or receipts, along with a short written timeline of events and the names of the people involved.' },
  );
  return list.slice(0, 5);
}

export default function Home() {
  const lead = leadAdvocate();
  const faqs = homeFaqs();
  const featured = ['bail-vs-anticipatory-bail', 'mutual-consent-divorce-process-delhi', 'how-to-file-an-fir-in-delhi'].map((s) => GUIDES.find((g) => g.slug === s));
  let n = 0;
  const num = () => String(++n).padStart(2, '0');

  return (
    <>
      <JsonLd data={graph(webPageNode({ path: '/', name: TITLE, description: DESC }), personNodes(), faqNode('/', faqs))} />

      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Advocates · {FIRM.city}</p>
            <h1 className="h1" style={{ marginTop: 28 }}>Clear counsel for criminal, family and property matters <em>in Delhi.</em></h1>
            <p className="lede">
              {lead
                ? `Legal Group is a Delhi law practice led by ${lead.name}, enrolled with the ${lead.barCouncil}. We read your papers, explain your options in plain language and represent you before Delhi’s courts.`
                : 'Legal Group is a Delhi law practice for criminal, family, property and civil matters. We read your papers, explain your options in plain language and represent you before Delhi’s courts.'}
            </p>
            <div className="actions">
              <Link href="/contact#enquiry" className="btn btn-primary">Request a document review<Arrow /></Link>
              <Link href="/guides" className="link-u">Browse legal guides</Link>
            </div>
          </div>
          <div className="hero-side card card-elev" id="enquiry">
            <EnquiryForm compact />
          </div>
        </div>
      </section>

      <section className="section" style={{ borderTop: '1px solid var(--line)' }} aria-labelledby="areas-h">
        <div className="wrap grid-12">
          <div className="c-4 stack">
            <p className="num">{num()}</p>
            <h2 id="areas-h" className="h2">What can Legal Group help with?</h2>
            <p className="lede">Criminal, family, property and civil matters before Delhi’s district courts and the Delhi High Court.</p>
          </div>
          <ul className="c-off-6-7 rowlist">
            {AREAS.map((a) => (
              <li key={a.slug}><Link href={`/${a.slug}`} className="rowlink"><div><h3 className="h3">{a.name}</h3><p>{a.summary}</p></div><RowArrow /></Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section band-navy" aria-labelledby="how-h">
        <div className="wrap">
          <p className="num">{num()}</p>
          <h2 id="how-h" className="h2 mt" style={{ maxWidth: '18ch' }}>How does a consultation with Legal Group work?</h2>
          <ol className="steps steps-3 mt-xl">
            <li className="step"><p className="step-n" aria-hidden="true">1</p><h3>Share what happened</h3><p>Send the FIR, notice, order or agreement through the form, or contact the office.</p></li>
            <li className="step"><p className="step-n" aria-hidden="true">2</p><h3>An advocate reads your papers</h3><p>We check deadlines, the court involved and the remedies open to you.</p></li>
            <li className="step"><p className="step-n" aria-hidden="true">3</p><h3>You decide, in writing</h3><p>You get the options, likely timeline and fees. There is no obligation to go ahead.</p></li>
          </ol>
        </div>
      </section>

      {lead && (
        <section className="section" aria-labelledby="adv-h">
          <div className="wrap grid-12" style={{ alignItems: 'center' }}>
            <div className="c-5">
              {lead.photo
                // eslint-disable-next-line @next/next/no-img-element
                ? <img src={lead.photo} alt={`Portrait of ${lead.name}`} width="480" height="600" loading="lazy" style={{ width: '100%', height: 'auto', aspectRatio: '4 / 5', objectFit: 'cover' }} />
                : null}
            </div>
            <div className="c-off-7-6 stack">
              <p className="num">{num()} · Who you will speak to</p>
              <h2 id="adv-h" className="h2">{lead.name}</h2>
              <dl className="facts">
                {lead.enrolment && <div><dt>Enrolment</dt><dd>{lead.enrolment}, {lead.barCouncil}{lead.enrolledYear ? `, ${lead.enrolledYear}` : ''}</dd></div>}
                {lead.qualifications && <div><dt>Qualifications</dt><dd>{lead.qualifications}</dd></div>}
                {lead.practiceAreas?.length > 0 && <div><dt>Practice areas</dt><dd>{lead.practiceAreas.join(', ')}</dd></div>}
                {lead.courts?.length > 0 && <div><dt>Courts</dt><dd>{lead.courts.join(', ')}</dd></div>}
              </dl>
              <Link href="/advocates" className="link-u">All advocates</Link>
            </div>
          </div>
        </section>
      )}

      <section className="section band-sand" aria-labelledby="guides-h">
        <div className="wrap">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16 }}>
            <div className="stack-s"><p className="num">{num()}</p><h2 id="guides-h" className="h2">Legal guides in plain language</h2></div>
            <Link href="/guides" className="link-u">All guides</Link>
          </div>
          <div className="tiles tiles-guides mt-l">
            {featured.map((g, i) => (
              <Link key={g.slug} href={`/guides/${g.slug}`} className={`tile${i === 0 ? ' tile-feature' : ''}`}>
                <p className="tag">{AREAS.find((a) => a.slug === g.area).name}</p>
                <div><h3 className="h3">{g.title}</h3><p className="small mt-s muted">{g.answer.split('. ')[0]}.</p></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-h">
        <div className="wrap grid-12">
          <div className="c-4 stack-s"><p className="num">{num()}</p><h2 id="faq-h" className="h2">Common questions</h2></div>
          <div className="c-off-6-7"><Faq items={faqs} /></div>
        </div>
      </section>
    </>
  );
}
