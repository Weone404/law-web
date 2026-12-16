import Link from 'next/link';

export const metadata = { title: { absolute: 'Page not found | Legal Justice Group' }, robots: { index: false } };

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap stack">
        <p className="eyebrow">Error 404</p>
        <h1 className="h1-page">This page could not be found</h1>
        <p className="lede">The page may have moved when the website was rebuilt. Try one of these instead.</p>
        <div className="actions"><Link href="/" className="btn btn-primary">Home</Link><Link href="/practice-areas" className="link-u">Practice areas</Link><Link href="/guides" className="link-u">Legal guides</Link><Link href="/laws" className="link-u">Indian laws</Link></div>
      </div>
    </section>
  );
}
