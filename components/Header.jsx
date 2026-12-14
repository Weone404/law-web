'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { NAV } from '@/lib/site';
import { Arrow, Monogram, RowArrow } from './Icons';

export default function Header({ phoneHref, phoneLabel }) {
  const path = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const btn = useRef(null);
  const closeBtn = useRef(null);

  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    if (!open) return undefined;
    document.documentElement.style.overflow = 'hidden';
    closeBtn.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => { document.documentElement.style.overflow = ''; window.removeEventListener('keydown', onKey); btn.current?.focus(); };
  }, [open]);

  const isActive = (href) => path === href || path.startsWith(`${href}/`);

  return (
    <header className="header">
      <div className="wrap">
        <Link href="/" className="brand" aria-label="Legal Group home"><Monogram /><span className="brand-name">Legal Group</span></Link>
        <nav className="nav" aria-label="Main">
          {NAV.map((n) => <Link key={n.href} href={n.href} aria-current={isActive(n.href) ? 'page' : undefined}>{n.label}</Link>)}
        </nav>
        <Link href="/contact#enquiry" className="btn btn-primary btn-sm header-cta">Request a review<Arrow /></Link>
        <button ref={btn} type="button" className="menu-btn" aria-label="Open menu" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(true)}>
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M2 6h16M2 14h16" stroke="currentColor" strokeWidth="1.5" /></svg>
        </button>
      </div>
      <div id="site-menu" className="menu-panel" role="dialog" aria-modal="true" aria-label="Menu" hidden={!open}>
        <div className="menu-head">
          <Link href="/" className="brand"><Monogram size={32} /><span className="brand-name">Legal Group</span></Link>
          <button ref={closeBtn} type="button" className="menu-btn" aria-label="Close menu" onClick={() => setOpen(false)}>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.5" /></svg>
          </button>
        </div>
        <nav className="menu-links" aria-label="Mobile">
          <Link href="/">Home<RowArrow /></Link>
          {NAV.map((n) => <Link key={n.href} href={n.href} aria-current={isActive(n.href) ? 'page' : undefined}>{n.label}<RowArrow /></Link>)}
          <Link href="/about">About<RowArrow /></Link>
        </nav>
        <div className="menu-foot">
          <Link href="/contact#enquiry" className="btn btn-primary">Request a document review<Arrow /></Link>
          {phoneHref && <a href={phoneHref} className="btn btn-outline">Call {phoneLabel}</a>}
        </div>
      </div>
    </header>
  );
}
