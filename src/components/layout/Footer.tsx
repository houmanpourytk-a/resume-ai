"use client";

import Link from "next/link";
import { Sparkles, ShieldCheck, Heart } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { dictionary } from "@/lib/i18n";

export const Footer = () => {
  const { language, isRtl } = useLanguage();
  const t = dictionary[language].footer;
  const nav = dictionary[language].nav;

  return (
    <footer className="border-t border-slate-800/80 bg-slate-950 pt-12 pb-8">
      <div dir={isRtl ? "rtl" : "ltr"} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top 3-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-800/80">
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/20"><Sparkles className="w-4 h-4" /></div>
              <span className="font-en font-bold text-lg text-white tracking-tight" dir="ltr">Resume<span className="text-blue-500">AI</span></span>
            </Link>
            <p className="text-sm text-slate-400 max-w-sm leading-6">{t.description}</p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-xs font-semibold text-emerald-300">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /><span dir="ltr">ATS Compliant Engine v2.5</span>
            </div>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">{t.product}</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link href="/upload" className="hover:text-blue-400 transition-colors">{nav.analyze}</Link></li>
              <li><Link href="/dashboard" className="hover:text-blue-400 transition-colors">{nav.dashboard}</Link></li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">{t.developer}</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="https://github.com/houmanpourytk-a" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors flex items-center gap-2">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.09.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.39-1.305.705-1.605-2.67-.305-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.305-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.875.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" /></svg>
                  <span>{t.github}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* STRICTLY LTR BOTTOM BAR FOR FLAWLESS TYPOGRAPHY */}
        <div dir="ltr" className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-en w-full">
          <p>{t.rights}</p>
          <div className="flex items-center gap-1.5 text-slate-400 bg-slate-900/50 border border-slate-800/80 px-4 py-2 rounded-full shadow-inner">
            <span>Built with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 animate-pulse" />
            <span>by</span>
            <a href="https://github.com/houmanpourytk-a" target="_blank" rel="noopener noreferrer" className="relative inline-block font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 hover:from-cyan-400 hover:to-blue-400 transition-all duration-300 px-1">
              Houman
              <span className="absolute inset-0 bg-blue-500/20 blur-md rounded-full -z-10" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};