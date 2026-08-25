"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, BarChart3, CheckCircle2, FileText, ShieldCheck, Sparkles, Upload, Wand2, Check, Zap, Lock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { dictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export default function Home() {
  const { language, isRtl } = useLanguage();
  const t = dictionary[language].home;
  const p = dictionary[language].pricing;
  const isFa = language === "fa";
  const ArrowIcon = isFa ? ArrowLeft : ArrowRight;

  const featureIcons = [FileText, BarChart3, Wand2];
  const scoreValues = [91, 78, 86, 95];

  const starter = p.starter;
  const pro = p.pro;
  const enterprise = p.enterprise;

  return (
    <div dir={isRtl ? "rtl" : "ltr"} className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.22),transparent_34%),radial-gradient(circle_at_top_right,rgba(14,165,233,0.16),transparent_30%)]" />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 items-center">
          <div className={cn("space-y-8", isFa ? "text-right" : "text-left")}>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-200">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span>{t.badge}</span>
            </div>
            <div className="space-y-5">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.12]">{t.title}</h1>
              <p className="max-w-2xl text-base sm:text-lg leading-8 text-slate-400">{t.subtitle}</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/upload"><Button size="lg" className="w-full sm:w-auto"><span>{t.primaryCta}</span><ArrowIcon className="w-5 h-5" /></Button></Link>
              <Link href="/dashboard"><Button variant="outline" size="lg" className="w-full sm:w-auto">{t.secondaryCta}</Button></Link>
            </div>
            <div className="grid sm:grid-cols-3 gap-3 pt-4">
              {t.stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
                  <p dir="ltr" className="font-en text-2xl font-bold text-white">{stat.value}</p>
                  <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 rounded-[2rem] bg-blue-500/10 blur-3xl" />
            <div className="relative rounded-[2rem] border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-blue-950/40 backdrop-blur">
              <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-5">
                <div><p className="text-sm text-slate-400">{t.mock.subtitle}</p><h2 className="mt-1 text-2xl font-bold text-white">{t.mock.title}</h2></div>
                <div className="w-12 h-12 rounded-2xl bg-blue-500/15 border border-blue-400/20 flex items-center justify-center"><ShieldCheck className="w-6 h-6 text-blue-400" /></div>
              </div>
              <div className="py-6 flex items-center gap-6">
                <div className="relative w-32 h-32 rounded-full bg-[conic-gradient(#3b82f6_0_82%,#1e293b_82%_100%)] flex items-center justify-center shrink-0">
                  <div className="w-24 h-24 rounded-full bg-slate-950 flex flex-col items-center justify-center">
                    <span dir="ltr" className="font-en text-3xl font-black text-white">82%</span>
                    <span className="text-xs text-slate-500">ATS</span>
                  </div>
                </div>
                <div className="space-y-3 flex-1">
                  {t.mock.sections.map((section, index) => (
                    <div key={section} className="space-y-1.5">
                      <div className="flex items-center justify-between gap-3 text-sm"><span className="text-slate-300">{section}</span><span dir="ltr" className="font-en text-slate-400">{scoreValues[index]}%</span></div>
                      <div className="h-2 rounded-full bg-slate-800 overflow-hidden"><div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" style={{ width: `${scoreValues[index]}%` }} /></div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" />
                  <div><p className="text-sm font-semibold text-emerald-200">{t.mock.recommendationTitle}</p><p className="mt-1 text-sm leading-6 text-emerald-100/80">{t.mock.recommendation}</p></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="border-t border-slate-800/80 bg-slate-950/70 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={cn("max-w-3xl", isFa ? "text-right" : "text-left")}>
            <div className="inline-flex items-center gap-2 text-blue-300 text-sm font-medium">
              <Upload className="w-4 h-4" />
              <span>{isFa ? "مسیر پروژه واقعی" : "Real product flow"}</span>
            </div>
            <h2 className="mt-3 text-3xl font-black text-white">{t.featuresTitle}</h2>
            <p className="mt-4 text-slate-400 leading-8">{t.featuresSubtitle}</p>
          </div>
          <div className="mt-10 grid md:grid-cols-3 gap-5">
            {t.features.map((feature, index) => {
              const Icon = featureIcons[index];
              return (
                <div key={feature.title} className={cn("rounded-3xl border border-slate-800 bg-slate-900/60 p-6 hover:border-blue-500/40 transition-colors", isFa ? "text-right" : "text-left")}>
                  <div className="w-12 h-12 rounded-2xl bg-blue-500/15 border border-blue-400/20 flex items-center justify-center"><Icon className="w-6 h-6 text-blue-400" /></div>
                  <h3 className="mt-5 text-lg font-bold text-white">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing Tiers Section */}
      <section id="pricing" className="py-20 border-t border-slate-800/80 scroll-mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/10 px-4 py-1.5 text-xs text-purple-300 font-medium">
            <Zap className="w-3.5 h-3.5 text-purple-400" />
            <span>{p.badge}</span>
          </div>
          <h2 className="text-3xl font-black text-white">{p.title}</h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm leading-7">{p.subtitle}</p>

          {/* Grid Container ALWAYS LTR so Column Order NEVER Flips */}
          <div className="mt-12 grid lg:grid-cols-3 gap-8 text-left" dir="ltr">
            
            {/* Starter Plan */}
            <div className={cn("rounded-3xl border border-slate-800 bg-slate-900/60 p-8 space-y-6 flex flex-col justify-between", isFa ? "text-right" : "text-left")} dir={isFa ? "rtl" : "ltr"}>
              <div>
                <h3 className="text-xl font-bold text-white">{starter.title}</h3>
                <p className="text-sm text-slate-400 mt-1">{starter.desc}</p>
                <div className="mt-4 flex items-baseline gap-1.5 font-bold">
                  <span className="text-3xl font-black text-white">{starter.price}</span>
                  <span className="text-sm text-slate-500 font-normal">{starter.period}</span>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-slate-300">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400 shrink-0" /> {starter.f1}</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400 shrink-0" /> {starter.f2}</li>
                </ul>
              </div>
            </div>

            {/* Pro Plan */}
            <div className={cn("rounded-3xl border border-blue-500/40 bg-gradient-to-b from-blue-950/30 to-slate-900/80 p-8 space-y-6 relative shadow-2xl shadow-blue-500/10 flex flex-col justify-between", isFa ? "text-right" : "text-left")} dir={isFa ? "rtl" : "ltr"}>
              <span className={cn("absolute -top-3 px-3 py-1 rounded-full bg-blue-600 text-white text-xs font-bold uppercase tracking-wider", isFa ? "left-6" : "right-6")}>
                {pro.badge}
              </span>
              <div>
                <h3 className="text-xl font-bold text-white">{pro.title}</h3>
                <p className="text-sm text-slate-400 mt-1">{pro.desc}</p>
                <div className="mt-4 flex items-baseline gap-1.5 font-bold">
                  <span className="text-3xl font-black text-white">{pro.price}</span>
                  <span className="text-sm text-blue-400 font-normal">{pro.period}</span>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-slate-200">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-blue-400 shrink-0" /> {pro.f1}</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-blue-400 shrink-0" /> {pro.f2}</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-blue-400 shrink-0" /> {pro.f3}</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-blue-400 shrink-0" /> {pro.f4}</li>
                </ul>
              </div>
              <Link href="/upload" className="block pt-2">
                <Button className="w-full">{pro.cta}</Button>
              </Link>
            </div>

            {/* GOLDEN ENTERPRISE PLAN */}
            <div className={cn("rounded-3xl border border-amber-500/40 bg-gradient-to-b from-amber-950/40 to-slate-900/80 p-8 space-y-6 relative flex flex-col justify-between shadow-[0_0_40px_-10px_rgba(245,158,11,0.25)] hover:shadow-[0_0_50px_-5px_rgba(245,158,11,0.4)] transition-all duration-300", isFa ? "text-right" : "text-left")} dir={isFa ? "rtl" : "ltr"}>
               <span className={cn("absolute -top-3 px-3 py-1 rounded-full border border-amber-400/50 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-amber-500/30", isFa ? "left-6" : "right-6")}>
                {enterprise.badge}
              </span>
              <div>
                <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">{enterprise.title}</h3>
                <p className="text-sm text-amber-200/60 mt-1">{enterprise.desc}</p>
                <div className="mt-4 flex items-baseline gap-1.5 font-bold">
                  <span className="text-2xl sm:text-3xl font-black text-white">{enterprise.price}</span>
                  <span className="text-xs sm:text-sm text-amber-400/80 font-normal">{enterprise.period}</span>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-slate-300">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-amber-400 shrink-0" /> {enterprise.f1}</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-amber-400 shrink-0" /> {enterprise.f2}</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-amber-400 shrink-0" /> {enterprise.f3}</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-amber-400 shrink-0" /> {enterprise.f4}</li>
                </ul>
              </div>
              <div className="pt-2">
                <Button variant="outline" className="w-full border-amber-500/30 text-amber-400 hover:bg-amber-500/10 cursor-not-allowed" disabled>
                  <Lock className="w-4 h-4 mr-2" />
                  {enterprise.cta}
                </Button>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}