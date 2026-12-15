'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { Seal } from './Icons';

// Bar Council of India disclaimer, shown once per visitor. Legally required notices are an
// accepted exception to Google's intrusive-interstitial guidance.
const KEY = 'lg-disclaimer-ok';

export default function DisclaimerDialog() {
  const ref = useRef(null);
  useEffect(() => {
    let seen = false;
    try { seen = localStorage.getItem(KEY) === '1'; } catch { seen = false; }
    if (!seen && ref.current && typeof ref.current.showModal === 'function') ref.current.showModal();
  }, []);
  const agree = () => {
    try { localStorage.setItem(KEY, '1'); } catch { /* storage blocked */ }
    ref.current?.close();
  };
  return (
    <dialog ref={ref} className="dlg" aria-labelledby="dlg-title" onCancel={(e) => e.preventDefault()}>
      <div className="dlg-body">
        <div className="dlg-seal"><Seal size={64} src="/brand/seal-192.webp" /></div>
        <h2 id="dlg-title">Disclaimer</h2>
        <p>The Bar Council of India does not permit advocates to solicit work or advertise. By continuing, you confirm that you are seeking information about Legal Justice Group of your own accord and that there has been no advertisement, solicitation or inducement by Legal Justice Group or its members.</p>
        <p>Content on this website is for general information only. It is not legal advice and does not create an advocate–client relationship. <Link href="/disclaimer">Read the full disclaimer</Link>.</p>
        <div className="actions mt-l">
          <button type="button" className="btn btn-primary" onClick={agree} autoFocus>I understand and wish to continue</button>
        </div>
      </div>
    </dialog>
  );
}
