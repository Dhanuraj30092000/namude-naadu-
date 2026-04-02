'use client';

import { useState, useEffect } from 'react';

export default function LanguageToggle() {
  const [lang, setLang] = useState<'en' | 'ml'>('en');

  useEffect(() => {
    const stored = localStorage.getItem('nadu-lang') as 'en' | 'ml' | null;
    if (stored) setLang(stored);
  }, []);

  const toggle = () => {
    const newLang = lang === 'en' ? 'ml' : 'en';
    setLang(newLang);
    localStorage.setItem('nadu-lang', newLang);
    document.documentElement.setAttribute('data-lang', newLang);
  };

  return (
    <button
      onClick={toggle}
      className="
        relative flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg
        bg-white/[0.04] border border-white/[0.08]
        hover:bg-white/[0.08] hover:border-white/[0.12]
        transition-all duration-300
        text-xs font-medium
      "
      title={lang === 'en' ? 'Switch to Malayalam' : 'Switch to English'}
    >
      <span className={`transition-opacity duration-200 ${lang === 'en' ? 'opacity-100' : 'opacity-40'}`}>
        EN
      </span>
      <span className="text-white/20">/</span>
      <span className={`font-malayalam transition-opacity duration-200 ${lang === 'ml' ? 'opacity-100' : 'opacity-40'}`}>
        മല
      </span>
    </button>
  );
}
