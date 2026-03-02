"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";

// IMPORTANT: react-pdf must be loaded client-side only
const ResumeViewer = dynamic(
  () => import("@/components/ResumePreview").then((m) => m.ResumeViewer),
  { ssr: false, loading: () => <div className="h-[700px] bg-slate-800 rounded-xl animate-pulse" /> }
);

const ResumeDownloadButton = dynamic(
  () => import("@/components/ResumePreview").then((m) => m.ResumeDownloadButton),
  { ssr: false, loading: () => <button className="px-5 py-2 bg-indigo-800 rounded-lg text-white text-sm">Loading...</button> }
);

export default function ResultPage() {
  const [resumeText, setResumeText] = useState<string>("");
  const router = useRouter();

  useEffect(() => {
    const saved = localStorage.getItem("resumeText");
    if (saved) setResumeText(saved);
  }, []);

  return (
    <main className="min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <div className="border-b border-slate-800 px-6 py-4 flex items-center justify-between">
        <a href="/" className="text-indigo-400 font-bold text-lg hover:text-indigo-300 transition">
          ✦ ResumeAI
        </a>
        <span className="text-slate-500 text-sm">Step 2 of 2 — Preview & Export</span>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-10">
        {/* Action Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">Your Resume is Ready</h1>
            <p className="text-slate-400 text-sm mt-1">
              Real text PDF — readable by all ATS systems.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => router.push("/builder")}
              className="px-4 py-2 text-sm rounded-lg border border-slate-600 text-slate-300 hover:bg-slate-800 transition"
            >
              ← Edit Details
            </button>
            {resumeText && <ResumeDownloadButton resumeText={resumeText} />}
          </div>
        </div>

        {/* Resume Preview */}
        {resumeText ? (
          <ResumeViewer resumeText={resumeText} />
        ) : (
          <div className="text-center py-24 text-slate-500">
            <p className="text-lg mb-4">No resume found.</p>
            <a href="/builder" className="text-indigo-400 underline hover:text-indigo-300">
              Go back and generate one →
            </a>
          </div>
        )}
      </div>
    </main>
  );
}