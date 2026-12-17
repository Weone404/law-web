import './globals.css';
import { Inter, Noto_Sans_Devanagari, Noto_Serif_Devanagari, Source_Serif_4 } from 'next/font/google';
import Header from '@/components/Header';
import TopBar from '@/components/TopBar';
import Footer from '@/components/Footer';
import MobileBar from '@/components/MobileBar';
import Analytics from '@/components/Analytics';
import JsonLd from '@/components/JsonLd';
import { SITE_URL } from '@/lib/site';
import { phoneDisplay, phoneE164, whatsappUrl } from '@/lib/firm';
import { graph, siteGraph } from '@/lib/schema';

const serif = Source_Serif_4({ subsets: ['latin'], style: ['normal', 'italic'], axes: ['opsz'], variable: '--font-serif-face', display: 'swap' });
const sans = Inter({ subsets: ['latin'], variable: '--font-sans-face', display: 'swap' });
// Devanagari faces for Hindi pages; not preloaded, so English pages never download them.
const hiSans = Noto_Sans_Devanagari({ subsets: ['devanagari'], weight: ['400', '500', '600'], variable: '--font-hi-sans', display: 'swap', preload: false });
const hiSerif = Noto_Serif_Devanagari({ subsets: ['devanagari'], weight: ['500', '600'], variable: '--font-hi-serif', display: 'swap', preload: false });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: 'Legal Justice Group',
  formatDetection: { telephone: false, address: false, email: false },
  icons: { icon: [{ url: '/favicon.ico', sizes: 'any' }, { url: '/icon.png', type: 'image/png', sizes: '192x192' }], apple: '/apple-touch-icon.png' },
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#FFFFFF' };

export default function RootLayout({ children }) {
  const tel = phoneE164();
  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable} ${hiSans.variable} ${hiSerif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');if(location.pathname.indexOf('/hi')===0)document.documentElement.lang='hi-IN'" }} />
      </head>
      <body className="has-mbar">
        <a href="#main" className="skip">Skip to content</a>
        <JsonLd data={graph(siteGraph())} />
        <TopBar />
        <Header phoneHref={tel ? `tel:${tel}` : null} phoneLabel={phoneDisplay()} />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar tel={tel} wa={whatsappUrl()} />
        <Analytics />
      </body>
    </html>
  );
}
