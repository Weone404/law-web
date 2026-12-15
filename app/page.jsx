import Link from 'next/link';
import EnquiryForm from '@/components/EnquiryForm';
import HeroLead from '@/components/HeroLead';
import Faq from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import { Arrow, Seal } from '@/components/Icons';
import { AREAS, TOPICS } from '@/lib/content/practice';
import { GUIDES } from '@/lib/content/guides';
import { LAWS } from '@/lib/content/laws';
import { FIRM, firmCourts } from '@/lib/firm';
import { advocatesWithMatters } from '@/lib/advocates';
import { meta } from '@/lib/seo';
import { faqNode, graph, personNodes, webPageNode } from '@/lib/schema';

const TITLE = 'Legal Justice Group | Advocates for Criminal & Family Law';
const DESC = 'Legal Justice Group is a group of advocates for criminal, family, property and civil matters. Read plain-language guides or ask an advocate to review.';
export const metadata = meta({ path: '/', title: TITLE, description: DESC });

// Extra words people type, so the search finds the right page.
const KEYS = {
  'criminal-law/bail': 'jail arrest custody release surety bail application',
  'criminal-law/anticipatory-bail': 'pre arrest advance bail 438 482 protection from arrest',
  'criminal-law/fir-and-complaints': 'police complaint zero fir e-fir report case registered',
  'criminal-law/quashing-of-fir': 'cancel fir quash 482 528 high court compromise settlement',
  'criminal-law/cheque-bounce': 'dishonour 138 ni act cheque return payment',
  'family-law/divorce': 'separation husband wife marriage cruelty desertion talaq',
  'family-law/mutual-consent-divorce': '13b agreed divorce settlement both agree',
  'family-law/child-custody': 'children kids guardian visitation access',
  'family-law/maintenance': 'alimony 125 144 support wife expenses',
  'family-law/domestic-violence': 'abuse dowry harassment protection order 498a pwdva',
  'property-law/property-disputes': 'land house possession partition inheritance tenant eviction',
  'property-law/title-verification': 'buy flat land due diligence documents check',
  'property-law/registration-and-documentation': 'sale deed gift deed lease stamp duty registry',
  'civil-law/legal-notice': 'notice reply demand',
  'civil-law/civil-suits': 'recovery money injunction contract suit',
  'civil-law/writ-petitions': 'high court article 226 government authority',
  'civil-law/consumer-complaints': 'consumer forum refund defective service builder insurance',
};

function finderItems() {
  return [
    ...TOPICS.map((t) => ({ label: t.name, href: `/${t.area}/${t.slug}`, kind: 'Service', keys: `${AREAS.find((a) => a.slug === t.area).name} ${KEYS[`${t.area}/${t.slug}`] || ''}` })),
    ...AREAS.map((a) => ({ label: a.name, href: `/${a.slug}`, kind: 'Service', keys: a.summary })),
    ...GUIDES.map((g) => ({ label: g.title, href: `/guides/${g.slug}`, kind: 'Guide' })),
    ...LAWS.map((l) => ({ label: l.name, href: `/laws/${l.slug}`, kind: 'Law', keys: l.short })),
  ];
}

function homeFaqs() {
  const list = [];
  if (FIRM.policies.reviewFee) list.push({ q: 'Is there a fee for the first review?', a: FIRM.policies.reviewFee });
  const courts = firmCourts();
  if (courts.length) list.push({ q: 'Which courts does Legal Justice Group appear in?', a: `Legal Justice Group’s advocates appear in ${courts.join(', ')}.` });
  if (FIRM.policies.onlineConsultation) list.push({ q: 'Can I consult online?', a: FIRM.policies.onlineConsultation });
  list.push(
    { q: 'Which law applies to a crime committed before July 2024?', a: 'The Indian Penal Code applies to offences committed before 1 July 2024, and cases already pending on that date continue under the CrPC. New offences fall under the Bharatiya Nyaya Sanhita and the Bharatiya Nagarik Suraksha Sanhita.' },
    { q: 'Do I need a lawyer for a consumer complaint?', a: 'No. You can file a consumer complaint yourself, including online on e-Daakhil. A lawyer helps with drafting, evidence and harder cases such as builder delays or insurance disputes.' },
    { q: 'What should I bring to a first consultation?', a: 'Bring every document connected to the matter, such as the FIR, notice, court order, agreement or receipts, along with a short written timeline of events and the names of the people involved.' },
  );
  return list.slice(0, 5);
}

const initials = (name) => name.replace(/^(Senior )?Advocate /, '').split(' ').filter(Boolean).map((w) => w[0]).slice(0, 2).join('');

export default function Home() {
  const seniors = FIRM.advocates.filter((a) => a.title === 'Senior Advocate').map((a) => a.name.replace(/^Senior Advocate /, ''));
  const words = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
  const n = FIRM.advocates.length;
  const lede = `Legal Justice Group is a group of ${words[n] || n} advocates${seniors.length ? `, including Senior Advocate${seniors.length > 1 ? 's' : ''} ${seniors.join(' and ')}` : ''}, for criminal, family, property and civil matters. We read your papers, explain your options in plain language and act for you in court.`;
  const faqs = homeFaqs();
  const featured = ['bail-vs-anticipatory-bail', 'mutual-consent-divorce-process-delhi', 'how-to-file-an-fir-in-delhi'].map((s) => GUIDES.find((g) => g.slug === s));
  const advocates = advocatesWithMatters();

  return (
    <>
      <JsonLd data={graph(webPageNode({ path: '/', name: TITLE, description: DESC }), personNodes(), faqNode('/', faqs))} />

      <section className="hero grain" aria-label="Introduction">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <div className="hero-emblem">
              <span className="sealwrap"><Seal size={64} src="/brand/seal-192.webp" /><span className="sheen" /></span>
              <p className="eyebrow">Law · Rights · Justice</p>
            </div>
            <HeroLead items={finderItems()} lede={lede} />
          </div>
          <div className="hero-side" id="enquiry">
            <div className="enq"><EnquiryForm compact variant="glass" /></div>
          </div>
        </div>
        <div className="wrap">
          <dl className="hero-facts">
            <div><dt>Advocates</dt><dd>{n}</dd></div>
            {seniors.length > 0 && <div><dt>Senior Advocates</dt><dd>{seniors.length}</dd></div>}
            <div><dt>Practice areas</dt><dd>{AREAS.length}</dd></div>
            <div><dt>Types of matter</dt><dd>{TOPICS.length}</dd></div>
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="areas-h">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <div><p className="eyebrow">Practice areas</p><h2 id="areas-h" className="h2 mt">What can we help you with?</h2><p className="lede">Choose an area, or go straight to the matter you’re facing.</p></div>
            <Link href="/practice-areas" className="link-u">All practice areas</Link>
          </div>
          <div className="svc-grid">
            {AREAS.map((a, k) => (
              <article key={a.slug} className="svc" data-reveal style={{ '--d': k }}>
                <p className="svc-n">0{k + 1}</p>
                <h3><Link href={`/${a.slug}`}>{a.name}</Link></h3>
                <p>{a.summary}</p>
                <ul>
                  {TOPICS.filter((t) => t.area === a.slug).slice(0, 4).map((t) => (
                    <li key={t.slug}><Link href={`/${a.slug}/${t.slug}`}>{t.name}<Arrow size={14} /></Link></li>
                  ))}
                </ul>
                <p className="more">View all {a.name.toLowerCase()} →</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section band-navy grain" aria-labelledby="how-h">
        <div className="wrap">
          <div data-reveal><p className="eyebrow">How it works</p><h2 id="how-h" className="h2 mt" style={{ maxWidth: '20ch' }}>Three steps, and you stay in control</h2></div>
          <ol className="steps steps-3 mt-xl">
            {[
              ['Share what happened', 'Send the FIR, notice, order or agreement through the form, or contact the office.'],
              ['An advocate reads your papers', 'We check deadlines, the court involved and the remedies open to you.'],
              ['You decide, in writing', 'You get the options, likely timeline and fees. There is no obligation to go ahead.'],
            ].map(([h, p], k) => (
              <li key={h} className="step-card" data-reveal style={{ '--d': k }}><p className="step-n foil" aria-hidden="true">0{k + 1}</p><h3>{h}</h3><p>{p}</p></li>
            ))}
          </ol>
          <div className="actions mt-xl" data-reveal><Link href="#enquiry" className="btn btn-gold">Start with step one<Arrow /></Link></div>
        </div>
      </section>

      {advocates.length > 0 && (
        <section className="section" aria-labelledby="adv-h">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <div><p className="eyebrow">Our advocates</p><h2 id="adv-h" className="h2 mt">Who will you speak to?</h2><p className="lede">Each matter goes to the advocate who handles that kind of case.</p></div>
              <Link href="/advocates" className="link-u">About our advocates</Link>
            </div>
            <ul className="adv-grid">
              {advocates.map((a, k) => (
                <li key={a.slug} data-reveal style={{ '--d': k % 3 }}>
                  <div className="adv">
                    <span className="adv-mark" aria-hidden="true">{initials(a.name)}</span>
                    <div>
                      <span className="tag">{a.title || 'Advocate'}</span>
                      <h3><Link href={`/advocates#${a.slug}`}>{a.name.replace(/^(Senior )?Advocate /, '')}</Link></h3>
                      {a.matters.length > 0 && <p>{a.matters.map((m, j) => <span key={m.href}>{j ? ', ' : ''}<Link href={m.href}>{m.name}</Link></span>)}</p>}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <div className="divider" aria-hidden="true"><Seal size={34} src="/brand/seal-96.webp" /></div>

      <section className="section" aria-labelledby="guides-h">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <div><p className="eyebrow">Legal guides</p><h2 id="guides-h" className="h2 mt">Answers in plain language</h2></div>
            <Link href="/guides" className="link-u">All guides</Link>
          </div>
          <div className="tiles tiles-guides mt-l">
            {featured.map((g, i) => (
              <Link key={g.slug} href={`/guides/${g.slug}`} className={`tile${i === 0 ? ' tile-feature grain' : ''}`} data-reveal style={{ '--d': i }}>
                <p className="tag">{AREAS.find((a) => a.slug === g.area).name}</p>
                <div><h3 className="h3">{g.title}</h3><p className="small mt-s muted">{g.answer.split('. ')[0]}.</p><p className="go mt">Read the guide <Arrow size={14} /></p></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section band-sand" aria-labelledby="faq-h">
        <div className="wrap grid-12">
          <div className="c-4 stack-s" data-reveal><p className="eyebrow">Questions</p><h2 id="faq-h" className="h2 mt">Common questions</h2></div>
          <div className="c-off-6-7" data-reveal><Faq items={faqs} /></div>
        </div>
      </section>

      <section className="section" aria-labelledby="cta-h">
        <div className="wrap">
          <div className="cta-band grain" data-reveal>
            <div><h2 id="cta-h" className="h2">Not sure where your matter fits?</h2><p>Send it anyway. An advocate will read it and tell you which law applies, which court hears it and what your options are.</p></div>
            <Link href="#enquiry" className="btn btn-gold">Ask an advocate<Arrow /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
