/* eslint-disable @next/next/no-html-link-for-pages */
// /app/tailor/page.tsx
import JobDescInput from "@/components/JobDescInput";

export default function TailorPage() {
  return (
    <main className="min-h-screen bg-slate-900 text-white">
      <div className="border-b border-slate-800 px-6 py-4 flex items-center justify-between">
        <a href="/" className="text-indigo-400 font-bold text-lg hover:text-indigo-300 transition">
          ✦ OrbitResume
        </a>
        <span className="text-slate-500 text-sm">ATS Job Tailoring</span>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Tailor to a Job</h1>
          <p className="text-slate-400 text-sm">
            Paste a job description below. Gemini will rewrite your existing resume to match the role and pass ATS filters.
          </p>
          <div className="mt-3 bg-amber-900/20 border border-amber-700 rounded-lg px-4 py-2">
            <p className="text-amber-400 text-xs">
              ⚠️ You need an existing resume first. <a href="/builder" className="underline hover:text-amber-300">Generate one</a> or <a href="/improve" className="underline hover:text-amber-300">upload one</a> before tailoring.
            </p>
          </div>
        </div>

        <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 md:p-8">
          <JobDescInput />
        </div>
      </div>
    </main>
  );
}