'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import LanguageToggle from './LanguageToggle';
import { useState } from 'react';

const navLinks = [
  { href: '/', label: 'Home', labelMl: 'ഹോം', icon: '🏠' },
  { href: '/topics', label: 'Topics', labelMl: 'വിഷയങ്ങൾ', icon: '📋' },
  { href: '/bills', label: 'Bills', labelMl: 'ബില്ലുകൾ', icon: '📜' },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-2xl bg-[#0a0a0f]/80 border-b border-white/[0.04]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500/30 to-orange-600/20 border border-amber-500/20 flex items-center justify-center text-lg transition-transform group-hover:scale-110 group-hover:rotate-3">
              🌴
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-white/90 tracking-tight leading-none">
                നാട് നമ്മുടെ
              </span>
              <span className="text-[9px] text-white/30 tracking-[0.08em] uppercase font-medium mt-0.5">
                നിങ്ങളെ ബാധിക്കുന്നത്
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden sm:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`
                    flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium
                    transition-all duration-200
                    ${isActive
                      ? 'bg-white/[0.08] text-white/90'
                      : 'text-white/40 hover:text-white/70 hover:bg-white/[0.04]'
                    }
                  `}
                >
                  <span className="text-sm">{link.icon}</span>
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right section */}
          <div className="flex items-center gap-2">
            <LanguageToggle />

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="sm:hidden flex items-center justify-center w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] transition-colors"
            >
              <svg className="w-4 h-4 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <nav className="sm:hidden pb-4 border-t border-white/[0.04] pt-3 animate-fadeIn">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`
                      flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium
                      transition-all duration-200
                      ${isActive
                        ? 'bg-white/[0.08] text-white/90'
                        : 'text-white/40 hover:text-white/70 hover:bg-white/[0.04]'
                      }
                    `}
                  >
                    <span>{link.icon}</span>
                    {link.label}
                    <span className="font-malayalam text-white/20 text-xs ml-auto">{link.labelMl}</span>
                  </Link>
                );
              })}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
