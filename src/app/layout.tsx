import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';

export const metadata: Metadata = {
  title: 'നാട് നമ്മുടെ — Nadu Nammude | Global Events → Kerala Impact',
  description: 'We monitor every significant world event and show Kerala people exactly how it affects their life, family, money, and safety. Real-time global event tracking with Kerala human impact reports.',
  keywords: ['Kerala', 'global events', 'impact', 'Gulf', 'diaspora', 'remittance', 'Malayalam', 'disaster', 'conflict', 'oil price', 'exchange rate', 'NORKA'],
  authors: [{ name: 'Nadu Nammude' }],
  openGraph: {
    title: 'നാട് നമ്മുടെ — Nadu Nammude',
    description: 'How do world events affect YOU? Kerala\'s global impact monitoring platform.',
    type: 'website',
    locale: 'en_IN',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen bg-[#06060b] text-white antialiased">
        <Header />
        <main className="min-h-[calc(100vh-4rem)]">
          {children}
        </main>
        <footer className="border-t border-white/[0.04] py-8 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="text-lg">🌴</span>
                <span className="text-sm font-semibold text-white/60 font-malayalam">നാട് നമ്മുടെ</span>
              </div>
              <p className="text-xs text-white/25 text-center sm:text-right max-w-md">
                We monitor world events and translate them into Kerala human impact reports. Unbiased. Factual. Actionable. Not a news website — an impact analysis platform.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3 mt-4">
              {['GDELT', 'GDACS (UN)', 'USGS', 'ReliefWeb', 'Kerala Migration Survey', 'NORKA', 'RBI'].map(s => (
                <span key={s} className="text-[9px] text-white/15">{s}</span>
              ))}
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
