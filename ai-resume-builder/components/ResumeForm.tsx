"use client";
import { useState, ChangeEvent, FormEvent } from "react";

interface FormData {
  name: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
  experience: string;
  education: string;
  skills: string;
}

interface ResumeFormProps {
  onResumeGenerated: (text: string) => void;
}

export default function ResumeForm({ onResumeGenerated }: ResumeFormProps) {
  const [formData, setFormData] = useState<FormData>({
    name: "", email: "", phone: "", location: "",
    summary: "", experience: "", education: "", skills: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    if (!formData.name.trim() || !formData.experience.trim()) {
      setError("Name and Experience are required.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Something went wrong."); return; }
      if (!data.resumeText) { setError("No resume returned from AI."); return; }
      onResumeGenerated(data.resumeText);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {(["name", "email", "phone", "location"] as const).map((field) => (
          <div key={field}>
            <label className="block text-sm font-medium text-slate-300 mb-1 capitalize">
              {field === "name" ? "Full Name *" : field.charAt(0).toUpperCase() + field.slice(1)}
            </label>
            <input
              type="text"
              name={field}
              value={formData[field]}
              onChange={handleChange}
              className="w-full bg-slate-800 border border-slate-700 text-white placeholder-slate-500 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />
          </div>
        ))}
      </div>

      {([
        { name: "summary", label: "Professional Summary", rows: 3, placeholder: "Brief overview of your background..." },
        { name: "experience", label: "Work Experience *", rows: 7, placeholder: "Software Engineer at Stripe (2021–2024)\n- Built payment APIs\n- Led team of 4" },
        { name: "education", label: "Education", rows: 3, placeholder: "B.S. Computer Science, MIT, 2020" },
        { name: "skills", label: "Skills", rows: 3, placeholder: "JavaScript, React, Node.js, Python..." },
      ] as const).map((field) => (
        <div key={field.name}>
          <label className="block text-sm font-medium text-slate-300 mb-1">{field.label}</label>
          <textarea
            name={field.name}
            value={formData[field.name]}
            onChange={handleChange}
            placeholder={field.placeholder}
            rows={field.rows}
            className="w-full bg-slate-800 border border-slate-700 text-white placeholder-slate-500 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition resize-none"
          />
        </div>
      ))}

      {error && (
        <p className="text-red-400 text-sm bg-red-900/20 border border-red-800 rounded-lg px-4 py-2">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2 text-sm"
      >
        {loading ? (
          <>
            <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
            </svg>
            Generating your resume...
          </>
        ) : "✨ Generate Resume"}
      </button>
    </form>
  );
}