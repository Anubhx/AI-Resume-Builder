/* eslint-disable @next/next/no-html-link-for-pages */
// /app/builder/page.tsx
"use client";

import { useRouter } from "next/navigation";
import ResumeForm from "@/components/ResumeForm";

export default function BuilderPage() {
  const router = useRouter();

  const handleResumeGenerated = (resumeText: string): void => {
    localStorage.setItem("resumeText", resumeText);
    router.push("/result");
  };

  return (
    <main className="min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <div className="border-b border-slate-800 px-6 py-4 flex items-center justify-between">
        <a href="/" className="text-indigo-400 font-bold text-lg tracking-tight hover:text-indigo-300 transition">
          ✦ ResumeAI
        </a>
        <span className="text-slate-500 text-sm">Step 1 of 2 — Fill your details</span>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Build Your Resume</h1>
          <p className="text-slate-400 text-sm">
            Fill in your details below. Gemini AI will craft a professional, ATS-optimized resume in seconds.
          </p>
        </div>

        <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 md:p-8">
          <ResumeForm onResumeGenerated={handleResumeGenerated} />
        </div>

        <p className="text-center text-slate-600 text-xs mt-6">
          Fields marked with * are required
        </p>
      </div>
    </main>
  );
}