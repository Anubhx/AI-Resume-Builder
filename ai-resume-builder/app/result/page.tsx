"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";

const ResumeViewer = dynamic(() => import("@/components/ResumePreview"), { ssr: false });
const ResumeDownloadButton = dynamic(() => import("@/components/ResumeDownloadButton"), { ssr: false });

export default function ResultPage() {
  const [resumeText, setResumeText] = useState<string>("");
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const saved = localStorage.getItem("resumeText");
    const alreadySaved = localStorage.getItem("resumeSaved");

    if (saved) {
      setResumeText(saved);

      // Only save to DB if not already saved
      if (!alreadySaved) {
        saveResume(saved);
        localStorage.setItem("resumeSaved", "true");
      }
    }
    setMounted(true);
  }, []);

  const saveResume = async (text: string) => {
    try {
      await fetch("/api/resumes/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: `Resume — ${new Date().toLocaleDateString()}`,
          content: text,
          type: localStorage.getItem("resumeType") || "generated",
        }),
      });
    } catch (err) {
      console.error("Auto-save failed:", err);
    }
  };

  if (!mounted) return null;

  return (
    <main className="min-h-screen bg-slate-900 text-white">
      <div className="border-b border-slate-800 px-6 py-4 flex items-center justify-between">
        <a href="/" className="text-indigo-400 font-bold text-lg hover:text-indigo-300 transition">
          ✦ OrbitResume 
        </a>
        <span className="text-slate-500 text-sm">Step 2 of 2 — Preview & Export</span>
      </div>
      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">Your Resume is Ready</h1>
            <p className="text-slate-400 text-sm mt-1">Real text PDF — readable by all ATS systems.</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => router.push("/builder")}
              className="px-4 py-2 text-sm rounded-lg border border-slate-600 text-slate-300 hover:bg-slate-800 transition"
            >
              ← Edit Details
            </button>
            <button
              onClick={() => {
                // Clear save guard when going to dashboard
                router.push("/dashboard");
              }}
              className="px-4 py-2 text-sm rounded-lg border border-slate-600 text-slate-300 hover:bg-slate-800 transition"
            >
              My Resumes
            </button>
            {resumeText && <ResumeDownloadButton resumeText={resumeText} />}
          </div>
        </div>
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