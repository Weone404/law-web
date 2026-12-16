import Script from 'next/script';

// GA4, loaded after the page is interactive. Also records Call and WhatsApp clicks (data-event).
export default function Analytics() {
  const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  if (!id) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${id}');document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-event]');if(a)gtag('event',a.getAttribute('data-event'));});`}</Script>
    </>
  );
}
