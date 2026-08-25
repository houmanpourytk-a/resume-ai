"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, Sparkles, Wand2, Loader2, Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Dropzone } from "@/components/ui/Dropzone";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { dictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const SAMPLE_RESUME_TEXT = `ALEX CARTER
Software Engineer | New York, USA | github.com/alexcarter-dev

PROFESSIONAL SUMMARY
Passionate Software Engineer with 4+ years of experience building modern, high-performance web applications using React, Next.js, and TypeScript. Expert in UI/UX architecture, state management, and API integrations.

CORE TECHNICAL SKILLS
Frontend: React, Next.js, TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Redux
Tools & Methods: Git, GitHub, REST APIs, GraphQL, Webpack, Jest, CI/CD, Responsive Design

WORK EXPERIENCE
Frontend Developer — Tech Solutions Inc (2020 - Present)
- Architected and deployed multi-page web platforms using Next.js, React, and TypeScript with 98+ Lighthouse performance scores.
- Implemented state management solutions using Redux, reducing unnecessary API calls by 35%.
- Integrated RESTful APIs, payment gateways, and real-time data visualization charts for SaaS dashboards.`;

const SAMPLE_JOB_DESCRIPTION = `Senior Frontend Developer (React / Next.js / TypeScript)

We are looking for a Senior Frontend Engineer to build high-performance, scalable web applications.

Requirements:
- 3+ years of experience with React, Next.js, and TypeScript.
- Strong knowledge of HTML5, CSS3, Tailwind CSS, and state management (Zustand/Redux).
- Deep understanding of REST APIs, Git workflows, performance optimization, and responsive UI design.
- Familiarity with CI/CD, Jest testing, and modern SaaS architecture is a plus.`;

export default function UploadPage() {
  const router = useRouter();
  const { language, isRtl } = useLanguage();
  const t = dictionary[language].upload;
  const isFa = language === "fa";

  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFillDemo = () => {
    setError(null);
    setJobDescription(SAMPLE_JOB_DESCRIPTION);
    // Create a dummy file just to satisfy UI
    const mockFile = new File(["dummy"], "Alex_Carter_Resume.pdf", { type: "application/pdf" });
    setFile(mockFile);
  };

  const handleAnalyze = async () => {
    setError(null);

    if (!file && !jobDescription) {
      setError(t.errors.noFile);
      return;
    }

    if (!jobDescription.trim()) {
      setError(t.errors.noJd);
      return;
    }

    setIsSubmitting(true);

    try {
      // IF IT IS THE DEMO FILE, BYPASS BACKEND PDF EXTRACTION TO PREVENT ERRORS
      if (file?.name === "Alex_Carter_Resume.pdf") {
        sessionStorage.setItem("resumeai_raw_data", JSON.stringify({
          resumeText: SAMPLE_RESUME_TEXT,
          jobDescription: jobDescription,
        }));
        router.push("/dashboard");
        return;
      }

      // OTHERWISE NORMAL REAL UPLOAD
      const formData = new FormData();
      formData.append("file", file!);
      formData.append("jobDescription", jobDescription);

      const response = await fetch("/api/analyze", { method: "POST", body: formData });
      const data = await response.json();
      
      if (!response.ok) throw new Error(data.error || "An error occurred during analysis.");

      sessionStorage.setItem("resumeai_raw_data", JSON.stringify({
        resumeText: data.resumeText,
        jobDescription: jobDescription,
      }));

      router.push("/dashboard");
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div dir={isRtl ? "rtl" : "ltr"} className="relative">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.18),transparent_40%)]" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className={cn("mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6", isFa ? "text-right" : "text-left")}>
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-200">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span dir="ltr" className="font-en">ResumeAI · Upload</span>
            </div>
            <h1 className="mt-4 text-3xl sm:text-4xl font-black text-white tracking-tight">{t.pageTitle}</h1>
            <p className="mt-3 max-w-2xl text-base text-slate-400 leading-8">{t.pageSubtitle}</p>
          </div>
          <Button type="button" variant="outline" onClick={handleFillDemo} className="border-amber-500/30 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 hover:text-amber-200 shrink-0">
            <Zap className="w-4 h-4 text-amber-400" />
            <span>{isFa ? "⚡ بارگذاری رزومه نمونه (تست سریع)" : "⚡ Load Sample Resume"}</span>
          </Button>
        </div>

        <div className="space-y-8 rounded-3xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8 shadow-2xl shadow-blue-950/20">
          <section className="space-y-4">
            <div><h2 className="text-lg font-bold text-white">{t.step1Title}</h2><p className="mt-1 text-sm text-slate-400">{t.step1Hint}</p></div>
            <Dropzone file={file} onFileChange={setFile} onError={setError} />
          </section>
          <div className="h-px bg-slate-800" />
          <section className="space-y-4">
            <div><h2 className="text-lg font-bold text-white">{t.step2Title}</h2><p className="mt-1 text-sm text-slate-400">{t.step2Hint}</p></div>
            <div className="space-y-2">
              <textarea value={jobDescription} onChange={(e) => setJobDescription(e.target.value)} placeholder={t.jdPlaceholder} rows={7} className={cn("w-full rounded-2xl border border-slate-800 bg-slate-950/70 p-4 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-blue-500/60 focus:ring-2 focus:ring-blue-500/20 resize-none transition-colors leading-7", isRtl ? "text-right" : "text-left")} dir={isRtl ? "rtl" : "ltr"} />
            </div>
          </section>
          <div className="h-px bg-slate-800" />
          <section className="space-y-4">
            <div><h2 className="text-lg font-bold text-white">{t.step3Title}</h2></div>
            {error && <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 flex items-start gap-3"><AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" /><p className="text-sm text-red-200">{error}</p></div>}
            <Button size="lg" onClick={handleAnalyze} disabled={isSubmitting} className="w-full sm:w-auto">
              {isSubmitting ? <><Loader2 className="w-5 h-5 animate-spin" /><span>{t.analyzeButtonLoading}</span></> : <><Wand2 className="w-5 h-5" /><span>{t.analyzeButton}</span></>}
            </Button>
          </section>
        </div>
      </div>
    </div>
  );
}