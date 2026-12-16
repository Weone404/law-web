import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import { Arrow } from '@/components/Icons';
import { CheckList } from '@/components/templates/Bits';
import { meta } from '@/lib/seo';
import { breadcrumbNode, graph, webPageNode } from '@/lib/schema';

const T = 'About Legal Justice Group | Advocates and Law Practice';
const D = 'About Legal Justice Group, a law practice for criminal, family, property and civil matters: how we work and how our legal guides are written.';
export const metadata = meta({ path: '/about', title: T, description: D });

export default function About() {
  const crumbs = [{ name: 'Home', href: '/' }, { name: 'About', href: '/about' }];
  return (
    <>
      <JsonLd data={graph(webPageNode({ path: '/about', name: T, description: D, type: 'AboutPage' }), breadcrumbNode(crumbs))} />
      <header className="page-head"><div className="wrap">
        <Breadcrumbs items={crumbs} />
        <h1 className="h1-page">About Legal Justice Group</h1>
        <p className="answer">Legal Justice Group (Legal Group) is a law practice handling criminal, family, property and civil matters. This website exists to explain the law clearly and to let people ask an advocate to review their papers.</p>
      </div></header>
      <div className="wrap article">
        <div className="prose">
          <h2>How do we work?</h2>
          <CheckList items={['We read the documents before giving a view, because the facts on paper decide most cases.', 'We explain options in plain language, including the option of doing nothing or settling.', 'We tell you the likely timeline and fees in writing before you decide.', 'We do not promise outcomes. No advocate can.']} />
          <h2>How are the guides written?</h2>
          <p>Each guide and law summary cites the statute or Supreme Court judgment it relies on, links to the official text on India Code where possible, and shows the date it was last updated. When the law changes, as it did on 1 July 2024 with the new criminal laws, the pages are revised.</p>
          <h2>What this website does not do</h2>
          <p>In line with Bar Council of India rules, this website does not advertise, compare Legal Justice Group with other advocates, publish client testimonials or claim results. It gives information about the firm and about Indian law.</p>
          <p><Link href="/contact#enquiry" className="btn btn-primary">Request a document review<Arrow /></Link></p>
        </div>
      </div>
    </>
  );
}
