import './globals.css';
import { Bodoni_Moda, Jost } from 'next/font/google';
import Header from '@/components/Header';
import TopBar from '@/components/TopBar';
import Footer from '@/components/Footer';
import MobileBar from '@/components/MobileBar';
import Analytics from '@/components/Analytics';
import JsonLd from '@/components/JsonLd';
import { SITE_URL } from '@/lib/site';
import { phoneDisplay, phoneE164, whatsappUrl } from '@/lib/firm';
import { graph, siteGraph } from '@/lib/schema';

const serif = Bodoni_Moda({ subsets: ['latin'], style: ['normal', 'italic'], weight: ['400', '500'], variable: '--font-bodoni', display: 'swap' });
const sans = Jost({ subsets: ['latin'], weight: ['300', '400', '500'], variable: '--font-jost', display: 'swap' });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: 'Legal Justice Group',
  formatDetection: { telephone: false, address: false, email: false },
  icons: { icon: '/icon.png', apple: '/apple-touch-icon.png' },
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
