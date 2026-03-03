/* eslint-disable @next/next/no-html-link-for-pages */
// /app/improve/page.jsx
import UploadResume from "@/components/UploadResume";

export default function ImprovePage() {
  return (
    <main className="min-h-screen bg-slate-900 text-white">
      <div className="border-b border-slate-800 px-6 py-4 flex items-center justify-between">
        <a href="/" className="text-indigo-400 font-bold text-lg hover:text-indigo-300 transition">
          ✦ OrbitResume
        </a>
        <span className="text-slate-500 text-sm">Improve Existing Resume</span>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Improve Your Resume</h1>
          <p className="text-slate-400 text-sm">
            Upload your existing resume as a PDF. Gemini will rewrite it with stronger language, better formatting, and quantified achievements.
          </p>
        </div>

        <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 md:p-8">
          <UploadResume />
        </div>

        <p className="text-center text-slate-600 text-xs mt-6">
          Your resume is never stored — processed in memory only.
        </p>
      </div>
    </main>
  );
}