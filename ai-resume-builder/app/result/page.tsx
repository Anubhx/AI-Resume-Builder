/* eslint-disable @typescript-eslint/prefer-as-const */
/* eslint-disable @next/next/no-html-link-for-pages */
// /app/result/page.tsx
"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";

export default function ResultPage() {
  const [resumeHTML, setResumeHTML] = useState<string>("");
  const [exporting, setExporting] = useState<boolean>(false);
  const resumeRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const saved = localStorage.getItem("resumeHTML");
    if (saved) setResumeHTML(saved);
  }, []);

  const handleExportPDF = async () => {
    setExporting(true);
    try {
      const html2pdf = (await import("html2pdf.js")).default;
      const element = resumeRef.current;

      if (!element) {
        throw new Error("Resume element not found.");
      }

      const options = {
        margin: 0.5,
        filename: "my-resume.pdf",
        image: { type: 'jpeg' as const, quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: "in", format: "letter", orientation: "portrait" as "portrait" },
      };

      await html2pdf().set(options).from(element).save();
    } catch (err) {
      console.error("PDF export failed:", err);
    } finally {
      setExporting(false);
    }
  };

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
            <p className="text-slate-400 text-sm mt-1">Review it below and export as PDF when you&apos;re happy.</p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => router.push("/builder")}
              className="px-4 py-2 text-sm rounded-lg border border-slate-600 text-slate-300 hover:bg-slate-800 transition"
            >
              ← Edit Details
            </button>

            <button
              onClick={handleExportPDF}
              disabled={exporting || !resumeHTML}
              className="px-5 py-2 text-sm rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 disabled:cursor-not-allowed text-white font-semibold transition flex items-center gap-2"
            >
              {exporting ? (
                <>
                  <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Exporting...
                </>
              ) : (
                "⬇ Export PDF"
              )}
            </button>
          </div>
        </div>

        {/* Resume Preview */}
        {resumeHTML ? (
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div
              ref={resumeRef}
              dangerouslySetInnerHTML={{ __html: resumeHTML }}
              className="p-2"
            />
          </div>
        ) : (
          <div className="text-center py-24 text-slate-500">
            <p className="text-lg mb-4">No resume found.</p>
            
            <a
              href="/builder"
              className="text-indigo-400 underline hover:text-indigo-300"
            >
              Go back and generate one →
            </a>
          </div>
        )}
      </div>
    </main>
  );
}