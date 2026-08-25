export type Language = "en" | "fa";

export const LANG_STORAGE_KEY = "resumeai-language";

export const languageMeta = {
  en: { htmlLang: "en", dir: "ltr", label: "English", switchLabel: "FA" },
  fa: { htmlLang: "fa", dir: "rtl", label: "فارسی", switchLabel: "EN" },
} as const;

export const dictionary = {
  en: {
    nav: { home: "Home", analyze: "Analyze Resume", dashboard: "Dashboard", pricing: "Pricing", cta: "Get Started" },
    footer: {
      description: "AI-Powered ATS resume optimization platform designed to boost interview callbacks with real-time keyword matching and vector PDF exports.",
      product: "Product",
      developer: "Developer",
      github: "GitHub Profile",
      rights: "ResumeAI © 2026 — ATS Optimization Engine"
    },
    pricing: {
      badge: "Flexible Plans",
      title: "Built for Job Seekers & Enterprises",
      subtitle: "Choose the plan that fits your career goals. No hidden fees or credit cards required for free tiers.",
      starter: { title: "Starter", desc: "Basic ATS Score check", price: "$0", period: "/ forever", f1: "Basic ATS Score", f2: "Keyword Matcher" },
      pro: { badge: "PORTFOLIO EDITION", title: "ResumeAI PRO", desc: "Full AI Optimization Suite", price: "$0", period: "/ Free Access", f1: "Google Gemini AI Integration", f2: "Live Interactive Editor", f3: "Vector Multi-page PDF Export", f4: "5 AI Interview Prep Questions", cta: "Get Started Free" },
      enterprise: { badge: "COMING SOON", title: "Enterprise", desc: "For ultimate career acceleration", price: "$20", period: "/ 6 mo", f1: "AI Voice Mock Interviews", f2: "Auto-apply to job boards", f3: "1-on-1 Career Mentoring", f4: "Custom UI Resume Builder", cta: "Join Waitlist" }
    },
    home: {
      badge: "AI-powered ATS resume optimization",
      title: "Turn your resume into an interview magnet.",
      subtitle: "Upload your resume, compare it with a Job Description, and get an ATS Score, skill-gap insights, and precise improvement suggestions.",
      primaryCta: "Analyze your resume",
      secondaryCta: "View dashboard",
      stats: [
        { value: "82%", label: "Average ATS Score target" },
        { value: "91%", label: "Technical skills coverage" },
        { value: "95%", label: "Formatting quality check" },
      ],
      mock: {
        title: "ATS Score",
        subtitle: "Resume analysis preview",
        recommendationTitle: "Top recommendation",
        recommendation: "Add 4 missing keywords from the target Job Description.",
        sections: ["Technical Skills", "Experience", "Keywords", "Formatting"],
      },
      featuresTitle: "What ResumeAI will prove in your portfolio",
      featuresSubtitle: "A real AI SaaS flow: upload, parse, analyze, score, recommend, and visualize results.",
      features: [
        { title: "CV Parsing", description: "Extract text and structure from PDF resumes before sending clean data to the AI layer." },
        { title: "ATS Scoring", description: "Score resume quality across keywords, skills, experience, and formatting." },
        { title: "AI Suggestions", description: "Generate targeted bullet-point improvements and cover-letter drafts." },
      ],
    },
    upload: {
      pageTitle: "Analyze your resume",
      pageSubtitle: "Upload your PDF resume and paste the Job Description to get an instant ATS analysis powered by AI.",
      step1Title: "Step 1 — Upload your resume",
      step1Hint: "Only PDF files up to 5MB are supported.",
      dropzoneTitle: "Drag & drop your resume here",
      dropzoneOr: "or",
      dropzoneBrowse: "Browse files",
      dropzoneFormat: "PDF · Max 5MB",
      fileSelected: "File selected",
      removeFile: "Remove file",
      step2Title: "Step 2 — Paste the Job Description",
      step2Hint: "Copy the full job description from LinkedIn, Indeed, or the company's website.",
      jdPlaceholder: "Paste the Job Description here...",
      jdCharCount: "characters",
      step3Title: "Step 3 — Start the analysis",
      analyzeButton: "Analyze with AI",
      analyzeButtonLoading: "Analyzing...",
      errors: {
        fileType: "Only PDF files are supported.",
        fileSize: "File is too large. Maximum size is 5MB.",
        noFile: "Please upload a resume first.",
        noJd: "Please paste the Job Description.",
        jdTooShort: "Job Description is too short. Please paste the full text.",
      },
    },
  },
  fa: {
    nav: { home: "خانه", analyze: "تحلیل رزومه", dashboard: "داشبورد", pricing: "تعرفه‌ها", cta: "شروع تحلیل" },
    footer: {
      description: "پلتفرم هوشمند بهینه‌سازی رزومه برای سیستم‌های استخدامی (ATS)؛ طراحی‌شده برای افزایش شانس مصاحبه با تطبیق زنده کلمات کلیدی.",
      product: "محصول",
      developer: "توسعه‌دهنده",
      github: "پروفایل گیت‌هاب",
      rights: "ResumeAI © 2026 — ATS Optimization Engine"
    },
    pricing: {
      badge: "تعرفه‌ها و دسترسی",
      title: "ساخته شده برای کارجویان و حرفه‌ای‌ها",
      subtitle: "پلن مناسب خود را انتخاب کنید. هیچ هزینه مخفی یا نیازی به کارت اعتباری برای پلن‌های رایگان نیست.",
      starter: { title: "استارتر", desc: "بررسی پایه امتیاز ATS", price: "رایگان", period: "/ برای همیشه", f1: "محاسبه امتیاز پایه ATS", f2: "بررسی کلمات کلیدی" },
      pro: { badge: "نسخه کامل و حرفه‌ای", title: "ResumeAI PRO", desc: "مجموعه کامل بهینه‌سازی هوش مصنوعی", price: "رایگان", period: "/ دسترسی کامل", f1: "متصل به هوش مصنوعی Google Gemini", f2: "ویرایشگر زنده و تعاملی رزومه", f3: "خروجی PDF وکتور چندصفحه‌ای", f4: "۵ سوال پیش‌بینی شده مصاحبه شغلی", cta: "همین الان شروع کنید" },
      enterprise: { badge: "به‌زودی", title: "Enterprise", desc: "برای شتاب‌دهی قطعی به مسیر شغلی", price: "۲,۰۰۰,۰۰۰ تومان", period: "/ ۶ ماهه", f1: "شبیه‌ساز صوتی مصاحبه با هوش مصنوعی", f2: "ارسال خودکار رزومه به شرکت‌ها", f3: "مشاوره اختصاصی مسیر شغلی", f4: "رزومه‌ساز گرافیکی و سفارشی", cta: "عضویت در لیست انتظار" }
    },
    home: {
      badge: "تحلیل هوشمند رزومه برای ATS با AI",
      title: "رزومه‌ات را آماده‌ی گرفتن مصاحبه کن.",
      subtitle: "رزومه‌ات را آپلود کن، با Job Description مقایسه کن و امتیاز ATS، فاصله مهارتی و پیشنهادهای دقیق برای بهتر شدن بگیر.",
      primaryCta: "شروع تحلیل رزومه",
      secondaryCta: "مشاهده داشبورد",
      stats: [
        { value: "82%", label: "هدف امتیاز ATS" },
        { value: "91%", label: "پوشش مهارت‌های فنی" },
        { value: "95%", label: "بررسی کیفیت فرمت‌بندی" },
      ],
      mock: {
        title: "امتیاز ATS",
        subtitle: "پیش‌نمایش تحلیل رزومه",
        recommendationTitle: "مهم‌ترین پیشنهاد",
        recommendation: "۴ کلمه کلیدی مهم از Job Description را به رزومه اضافه کن.",
        sections: ["مهارت‌های فنی", "تجربه کاری", "کلمات کلیدی", "فرمت‌بندی"],
      },
      featuresTitle: "ResumeAI چه چیزی را در رزومه‌ات ثابت می‌کند؟",
      featuresSubtitle: "یک جریان واقعی AI SaaS: آپلود، استخراج متن، تحلیل، امتیازدهی، پیشنهاد اصلاح و نمایش نتیجه در داشبورد.",
      features: [
        { title: "استخراج اطلاعات رزومه", description: "متن و ساختار رزومه PDF استخراج می‌شود تا داده‌ی تمیز وارد لایه AI شود." },
        { title: "امتیازدهی ATS", description: "کیفیت رزومه از نظر کلمات کلیدی، مهارت‌ها، تجربه و فرمت‌بندی بررسی می‌شود." },
        { title: "پیشنهاد اصلاح با AI", description: "پیشنهادهای دقیق برای بهتر کردن بولت‌پوینت‌ها و ساخت Cover Letter تولید می‌شود." },
      ],
    },
    upload: {
      pageTitle: "تحلیل رزومه",
      pageSubtitle: "رزومه‌ی PDF خود را آپلود کن و متن Job Description را وارد کن تا تحلیل ATS آنی مبتنی بر AI بگیری.",
      step1Title: "مرحله ۱ — آپلود رزومه",
      step1Hint: "فقط فایل PDF تا حجم ۵ مگابایت پشتیبانی می‌شود.",
      dropzoneTitle: "رزومه‌ی خود را اینجا بکش و رها کن",
      dropzoneOr: "یا",
      dropzoneBrowse: "انتخاب فایل",
      dropzoneFormat: "PDF · حداکثر ۵ مگابایت",
      fileSelected: "فایل انتخاب شد",
      removeFile: "حذف فایل",
      step2Title: "مرحله ۲ — وارد کردن Job Description",
      step2Hint: "متن کامل شرح شغل را از LinkedIn، Indeed یا سایت شرکت کپی کن.",
      jdPlaceholder: "متن Job Description را اینجا وارد کن...",
      jdCharCount: "کاراکتر",
      step3Title: "مرحله ۳ — شروع تحلیل",
      analyzeButton: "تحلیل با AI",
      analyzeButtonLoading: "در حال تحلیل...",
      errors: {
        fileType: "فقط فایل PDF پشتیبانی می‌شود.",
        fileSize: "حجم فایل خیلی زیاد است. حداکثر ۵ مگابایت مجاز است.",
        noFile: "لطفاً ابتدا رزومه‌ات را آپلود کن.",
        noJd: "لطفاً متن Job Description را وارد کن.",
        jdTooShort: "متن Job Description خیلی کوتاه است. لطفاً متن کامل را وارد کن.",
      },
    },
  },
} as const;
