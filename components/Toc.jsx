'use client';

import { useEffect, useRef, useState } from 'react';

// "On this page" with a liquid-glass highlight that glides to the section being read.
export default function Toc({ items, label = 'On this page' }) {
  const [active, setActive] = useState(items[0]?.[0]);
  const [pill, setPill] = useState(null);
  const nav = useRef(null);
  const lock = useRef(0);

  useEffect(() => {
    const els = items.map(([id]) => document.getElementById(id)).filter(Boolean);
    if (!els.length) return undefined;
    let raf = 0;
    const measure = () => {
      raf = 0;
      if (Date.now() < lock.current) return;
      const line = window.innerHeight * 0.3;
      let cur = els[0].id;
      for (const el of els) { if (el.getBoundingClientRect().top - line <= 0) cur = el.id; }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = els[els.length - 1].id;
      setActive(cur);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(measure); };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, [items]);

  useEffect(() => {
    const a = nav.current?.querySelector(`a[href="#${CSS.escape(active || '')}"]`);
    if (a) setPill({ top: a.offsetTop, height: a.offsetHeight });
  }, [active]);

  return (
    <nav aria-label={label} className="toc" ref={nav}>
      <p className="tag" style={{ marginBottom: 8 }}>{label}</p>
      {pill && <span className="toc-glass" aria-hidden="true" style={{ transform: `translateY(${pill.top}px)`, height: pill.height }} />}
      {items.map(([id, label]) => (
        <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}
          onClick={() => { setActive(id); lock.current = Date.now() + 900; }}>{label}</a>
      ))}
    </nav>
  );
}
