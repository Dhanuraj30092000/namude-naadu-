import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';

export const metadata: Metadata = {
  title: 'നാട് നമ്മുടെ — Nadu Nammude | Kerala Impact News',
  description: 'Understand how world, Indian, and Kerala politics directly impacts your daily life. Plain-language impact chains for every Keralite — from Gulf tensions to vegetable prices.',
  keywords: ['Kerala', 'politics', 'impact', 'news', 'Malayalam', 'Gulf', 'India', 'civic education'],
  authors: [{ name: 'Nadu Nammude' }],
  openGraph: {
    title: 'നാട് നമ്മുടെ — Nadu Nammude',
    description: 'How does the news affect YOU? Kerala\'s civic education platform.',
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
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="text-lg">🌴</span>
                <span className="text-sm font-semibold text-white/60 font-malayalam">നാട് നമ്മുടെ</span>
              </div>
              <p className="text-xs text-white/25 text-center sm:text-right max-w-md">
                A non-partisan civic education platform. We explain facts and consequences — not opinions about parties.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
