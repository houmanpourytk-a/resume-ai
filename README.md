<div align="center">

  # 🚀 ResumeAI — Production-Grade ATS Resume Optimizer & AI SaaS

  <p align="center">
    <b>Turn your resume into an interview magnet using real-time AI keyword matching, ATS health checks, live editing, and multi-page vector PDF exports.</b>
  </p>

  <p align="center">
    <a href="https://github.com/houmanpourytk-a/resume-ai">
      <img src="https://img.shields.io/badge/Next.js-15.3-black?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 15" />
    </a>
    <a href="https://github.com/houmanpourytk-a/resume-ai">
      <img src="https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    </a>
    <a href="https://github.com/houmanpourytk-a/resume-ai">
      <img src="https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
    </a>
    <a href="https://github.com/houmanpourytk-a/resume-ai">
      <img src="https://img.shields.io/badge/Google_Gemini-1.5_Flash-8E7CC3?style=for-the-badge&logo=google&logoColor=white" alt="Google Gemini AI" />
    </a>
    <a href="https://github.com/houmanpourytk-a/resume-ai">
      <img src="https://img.shields.io/badge/License-MIT-emerald?style=for-the-badge" alt="License" />
    </a>
  </p>

</div>

---

## 💡 Overview

**ResumeAI** is a full-stack, enterprise-ready AI SaaS application built from the ground up to solve a critical problem for modern job seekers: **passing Applicant Tracking Systems (ATS)**. 

Unlike basic wrappers, ResumeAI performs server-side PDF text extraction, leverages **Google Gemini 1.5 Flash AI** for semantic gap analysis, inspects formatting health, generates tailored cover letters, predicts 5 technical interview questions, and provides an **interactive live editor** before rendering high-resolution, multi-page vector PDFs in both English (LTR) and Persian (RTL with Vazirmatn font).

---

## ✨ Core Key Features

### 🤖 1. Google Gemini 1.5 Flash AI Engine
- **Structured JSON Parsing:** Bypasses unstructured text output by forcing strict JSON responses from Gemini AI.
- **Fall-back Architecture:** Operates with a robust, zero-downtime local algorithmic engine if API keys or network requests fail.
- **Cliché & Weak Verb Detection:** Automatically flags empty jargon (e.g., *"hard worker"*, *"team player"*) and replaces them with impact-driven action verbs (*"Engineered"*, *"Optimized"*).

### 📊 2. ATS Match Gauge & Analytics
- **Dynamic Score Ring:** Real-time visual gauge measuring ATS match percentage (0-100%).
- **Score Breakdown:** Individual progress bars for **Technical Skills**, **Keywords Coverage**, and **Formatting Quality**.
- **Keyword Gap Matrix:** Visual green (Matched) and amber (Missing) badges extracted directly from target Job Descriptions.

### 🛡️ 3. ATS Format Health Inspector
- **X-Ray Contact Audit:** Scans PDF text using regex for vital applicant metadata: Email presence, Phone number, LinkedIn profile URL, and Portfolio presence.
- **Word Count Density:** Validates if the resume length falls within the optimal ATS range (200–1200 words).

### 🎯 4. AI Interview Prep Generator
- **5 Predicted Questions:** Generates 5 tailored technical, architectural, behavioral, and situational interview questions based on the candidate's resume gaps.
- **Model Answers:** Provides ready-to-study model answers in both English and Persian.

### ✏️ 5. Interactive Live Inline Editor
- **Zero-Regenerate Editing:** Allows candidates to edit Full Name, Job Title, Key Skills, and Body Experience live on the dashboard before exporting.
- **Instant PDF Binding:** The vector PDF generator binds directly to the live edited state.
- **One-Click Reset:** Instant reset button to restore original AI-generated text if needed.

### 📄 6. High-Resolution Multi-Page Vector PDF Export
- **Native Typography Engine:** Employs `Vazirmatn` font for Persian RTL and `Geist/Arial` for English LTR, preventing character separation bugs (`Mojibake`).
- **Harvard Standard Format:** Produces clean, professional, ATS-compliant PDF layouts with blue top-accent bars and clear section dividers.
- **Multi-Page Support:** Dynamically handles 1 to 5+ page documents without page-break slicing or clipping.

### 🌐 7. Complete Bilingual Engine (FA / EN)
- **Full i18n Context:** Instant language switching between English (LTR) and Persian (RTL).
- **Flawless Layout Control:** Preserves technical English terms (e.g., *React, Next.js, API*) without sentence-reversal or broken typography.

### 💵 8. Real-Time Currency Converter API
- **Live Nobitex API Integration:** Connects to live exchange market orderbooks to fetch real-time USD/Toman exchange rates.
- **3-Hour Revalidation Cache:** Next.js ISR (Incremental Static Regeneration) revalidates rates every 10,800 seconds (3 hours) for max performance.

---

## 🛠️ Tech Stack & Architecture

| Category | Technology | Description |
| :--- | :--- | :--- |
| **Framework** | **Next.js 15 (App Router)** | Server Components, Server Actions, Dynamic API Routes |
| **Language** | **TypeScript 5.0** | Strict type definitions across all data payloads |
| **Styling** | **Tailwind CSS v4** | Dark Mode theme, Glassmorphism, Custom Animations |
| **AI Engine** | **Google Gemini 1.5 Flash** | High-speed structured JSON content generation |
| **PDF Extraction** | **unpdf / pdf-parse** | Server-side PDF binary parsing |
| **PDF Export** | **jsPDF & html2canvas** | High-resolution 2x canvas vector rendering |
| **Typography** | **Vazirmatn & Geist** | Next/Font Google optimization for RTL/LTR |
| **Icons** | **Lucide React** | Modern, lightweight SVG iconography |

---

## 📁 Project Folder Structure

```text
resume-ai/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── analyze/        # PDF extraction & Gemini AI routes
│   │   │   └── exchange/       # Live USD-to-Toman exchange rate API
│   │   ├── dashboard/          # Analytics report & live editor page
│   │   ├── upload/             # Drag & Drop PDF upload page + 1-Click Demo
│   │   ├── globals.css         # Glassmorphism & Mac-style scrollbars
│   │   ├── layout.tsx          # Root layout with i18n provider & metadata
│   │   └── page.tsx            # Landing page with pricing tiers
│   ├── components/
│   │   ├── layout/             # Navbar, Footer (with Neon Houman badge)
│   │   ├── providers/          # LanguageProvider (i18n state)
│   │   └── ui/                 # Reusable Button, Dropzone components
│   ├── lib/
│   │   ├── ats-engine.ts       # Fallback ATS scoring & dictionary logic
│   │   ├── i18n.ts             # English & Persian dictionary mappings
│   │   ├── pdf-generator.ts    # Multi-page vector PDF export engine
│   │   └── utils.ts            # Tailwind class merger
├── .env.local                  # Secure API key storage
├── next.config.ts              # Security headers & server external packages
└── package.json
🔒 Security Audit & Hardening
🛡️ Zero Client-Side API Key Leakage: Google Gemini API Key is stored in .env.local and executed exclusively inside Server Components.
🛡️ Anti-DDoS & Rate Limiting: API endpoints implement in-memory IP rate-limiting (Max 5 requests/min per IP).
🛡️ Payload Validation: Server-side 5MB payload limit to prevent buffer overflow attacks.
🛡️ Hardened HTTP Headers: Configured X-XSS-Protection, X-Frame-Options (SameOrigin), X-Content-Type-Options (nosniff), and Strict-Transport-Security.
⚡ Quick Start
1. Clone the repository
Bash

git clone https://github.com/houmanpourytk-a/resume-ai.git
cd resume-ai
2. Install dependencies
Bash

npm install
3. Configure Environment Variables
Create a .env.local file in the root folder:

env

GEMINI_API_KEY="your_google_gemini_api_key_here"
(Get a free API key at Google AI Studio)

4. Run Development Server
Bash

npm run dev
Open http://localhost:3000 in your browser.

👤 Author
Developed with ❤️ by Houman

GitHub: @houmanpourytk-a
Role: Frontend Developer & Web Architect