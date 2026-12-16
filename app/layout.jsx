import './globals.css';
import { Inter, Source_Serif_4 } from 'next/font/google';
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
    <html lang="en-IN" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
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
