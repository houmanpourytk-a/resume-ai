"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Home as HomeIcon, LayoutDashboard, Sparkles, Tag } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { dictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const Navbar = () => {
  const pathname = usePathname();
  const { language, isRtl, setLanguage } = useLanguage();
  const nav = dictionary[language].nav;

  const navItems = [
    { href: "/", label: nav.home, icon: HomeIcon },
    { href: "/upload", label: nav.analyze, icon: FileText },
    { href: "/dashboard", label: nav.dashboard, icon: LayoutDashboard },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
      <div
        dir={isRtl ? "rtl" : "ltr"}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4"
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5" />
          </div>

          <span
            dir="ltr"
            className="font-en font-bold text-xl text-white tracking-tight"
          >
            Resume<span className="text-blue-500">AI</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-900/60 border border-slate-800/80 p-1 rounded-2xl">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all duration-200",
                  isActive
                    ? "bg-blue-600/20 text-blue-300 border border-blue-500/30 shadow-sm"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                )}
              >
                <Icon className={cn("w-3.5 h-3.5", isActive ? "text-blue-400" : "text-slate-400")} />
                <span>{item.label}</span>
              </Link>
            );
          })}

          <a
            href="/#pricing"
            className="px-3.5 py-1.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-all duration-200 flex items-center gap-1.5"
          >
            <Tag className="w-3.5 h-3.5 text-slate-400" />
            <span>{nav.pricing}</span>
          </a>
        </nav>

        {/* Right Actions: GitHub + Language + CTA */}
        <div className="flex items-center gap-2.5">
          {/* GitHub Button */}
          <a
            href="https://github.com/houmanpourytk-a"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-xl border border-slate-800 bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors hidden sm:flex items-center justify-center"
            title="GitHub Repository"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.09.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.39-1.305.705-1.605-2.67-.305-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.305-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.875.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
          </a>

          {/* Segmented Language Control */}
          <div
            dir="ltr"
            className="flex items-center rounded-xl border border-slate-800 bg-slate-900/90 p-1 text-xs font-semibold"
          >
            <button
              type="button"
              onClick={() => setLanguage("fa")}
              className={cn(
                "px-2.5 py-1 rounded-lg transition-all duration-200",
                language === "fa"
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                  : "text-slate-400 hover:text-slate-200"
              )}
            >
              FA
            </button>
            <button
              type="button"
              onClick={() => setLanguage("en")}
              className={cn(
                "px-2.5 py-1 rounded-lg transition-all duration-200",
                language === "en"
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                  : "text-slate-400 hover:text-slate-200"
              )}
            >
              EN
            </button>
          </div>

          <Link href="/upload">
            <Button size="sm">{nav.cta}</Button>
          </Link>
        </div>
      </div>
    </header>
  );
};