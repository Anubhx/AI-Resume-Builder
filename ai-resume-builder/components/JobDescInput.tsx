// /components/JobDescInput.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function JobDescInput() {
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleTailor = async () => {
    setError("");

    const resumeHTML = localStorage.getItem("resumeHTML");

    if (!resumeHTML) {
      setError("No resume found. Please generate or improve a resume first.");
      return;
    }

    if (jobDescription.trim().length < 30) {
      setError("Please paste a full job description.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/tailor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeHTML, jobDescription }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        return;
      }

      localStorage.setItem("resumeHTML", data.resumeHTML);
      router.push("/result");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Paste the Job Description
        </label>
        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder={`We are looking for a Senior Software Engineer with experience in React, Node.js, and AWS. You will be responsible for building scalable microservices...`}
          rows={12}
          className="w-full bg-slate-800 border border-slate-700 text-white placeholder-slate-500 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition resize-none"
        />
        <p className="text-slate-600 text-xs mt-1">
          {jobDescription.length} characters — paste the full job posting for best results
        </p>
      </div>

      {error && (
        <p className="text-red-400 text-sm bg-red-900/20 border border-red-800 rounded-lg px-4 py-2">
          {error}
        </p>
      )}

      <button
        onClick={handleTailor}
        disabled={loading}
        className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 text-sm"
      >
        {loading ? (
          <>
            <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
            </svg>
            Tailoring your resume...
          </>
        ) : (
          "🎯 Tailor Resume to This Job"
        )}
      </button>
    </div>
  );
}