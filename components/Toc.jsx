'use client';

import { useEffect, useRef, useState } from 'react';

// "On this page" with a liquid-glass highlight that glides to the section being read.
// Long lists never run off the screen: the list is capped to the space left in the sticky side panel and
// scrolls on its own (globals.css), and it follows the reader so the highlighted section always stays in view.
export default function Toc({ items, label = 'On this page' }) {
  const [active, setActive] = useState(items[0]?.[0]);
  const [pill, setPill] = useState(null);
  const list = useRef(null);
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

  // Fade hints at the top/bottom edge when there is more of the list to scroll to.
  useEffect(() => {
    const el = list.current;
    if (!el) return undefined;
    const edges = () => {
      const more = el.scrollHeight - el.clientHeight > 2;
      el.dataset.above = String(more && el.scrollTop > 2);
      el.dataset.below = String(more && el.scrollTop + el.clientHeight < el.scrollHeight - 2);
    };
    edges();
    el.addEventListener('scroll', edges, { passive: true });
    const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(edges) : null;
    ro?.observe(el);
    return () => { el.removeEventListener('scroll', edges); ro?.disconnect(); };
  }, [items]);

  useEffect(() => {
    const el = list.current;
    const a = el?.querySelector(`a[href="#${CSS.escape(active || '')}"]`);
    if (!a) return;
    setPill({ top: a.offsetTop, height: a.offsetHeight });
    // Keep the highlighted section in view inside the list (scrolls only the list, never the page).
    if (el.scrollHeight - el.clientHeight > 2) {
      const pad = 24;
      const top = a.offsetTop;
      const bottom = top + a.offsetHeight;
      if (top - pad < el.scrollTop || bottom + pad > el.scrollTop + el.clientHeight) {
        const target = Math.max(0, Math.min(top - el.clientHeight / 3, el.scrollHeight - el.clientHeight));
        const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollTo({ top: target, behavior: smooth ? 'smooth' : 'auto' });
      }
    }
  }, [active]);

  return (
    <nav aria-label={label} className="toc">
      <p className="tag" style={{ marginBottom: 8 }}>{label}</p>
      <div className="toc-list" ref={list}>
        {pill && <span className="toc-glass" aria-hidden="true" style={{ transform: `translateY(${pill.top}px)`, height: pill.height }} />}
        {items.map(([id, text]) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}
            onClick={() => { setActive(id); lock.current = Date.now() + 900; }}>{text}</a>
        ))}
      </div>
    </nav>
  );
}
