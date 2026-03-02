// /components/ResumeForm.tsx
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

interface Field {
  name: keyof FormData;
  label: string;
  type: "input" | "textarea";
  placeholder: string;
  rows?: number;
}

interface ResumeFormProps {
  onResumeGenerated: (text: string) => void;
}

export default function ResumeForm({ onResumeGenerated }: ResumeFormProps) {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    location: "",
    summary: "",
    experience: "",
    education: "",
    skills: "",
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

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

      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        return;
      }

      onResumeGenerated(data.resumeText); // ← fixed here
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const fields: Field[] = [
    { name: "name", label: "Full Name *", type: "input", placeholder: "John Doe" },
    { name: "email", label: "Email", type: "input", placeholder: "john@example.com" },
    { name: "phone", label: "Phone", type: "input", placeholder: "+1 (555) 000-0000" },
    { name: "location", label: "Location", type: "input", placeholder: "San Francisco, CA" },
    {
      name: "summary",
      label: "Professional Summary",
      type: "textarea",
      placeholder: "Brief overview of your background and goals...",
      rows: 3,
    },
    {
      name: "experience",
      label: "Work Experience *",
      type: "textarea",
      placeholder: `Software Engineer at Stripe (2021–2024)\n- Built payment APIs used by 10k+ merchants\n- Led team of 4 engineers\n\nJunior Developer at Startup XYZ (2019–2021)\n- Developed React frontend from scratch`,
      rows: 7,
    },
    {
      name: "education",
      label: "Education",
      type: "textarea",
      placeholder: "B.S. Computer Science, MIT, 2020",
      rows: 3,
    },
    {
      name: "skills",
      label: "Skills",
      type: "textarea",
      placeholder: "JavaScript, React, Node.js, Python, PostgreSQL, Docker",
      rows: 3,
    },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {fields.slice(0, 4).map((field) => (
          <div key={field.name}>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              {field.label}
            </label>
            <input
              type="text"
              name={field.name}
              value={formData[field.name]}
              onChange={handleChange}
              placeholder={field.placeholder}
              className="w-full bg-slate-800 border border-slate-700 text-white placeholder-slate-500 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            />
          </div>
        ))}
      </div>

      {fields.slice(4).map((field) => (
        <div key={field.name}>
          <label className="block text-sm font-medium text-slate-300 mb-1">
            {field.label}
          </label>
          <textarea
            name={field.name}
            value={formData[field.name]}
            onChange={handleChange}
            placeholder={field.placeholder}
            rows={field.rows}
            className="w-full bg-slate-800 border border-slate-700 text-white placeholder-slate-500 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition resize-none"
          />
        </div>
      ))}

      {error && (
        <p className="text-red-400 text-sm bg-red-900/20 border border-red-800 rounded-lg px-4 py-2">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 text-sm"
      >
        {loading ? (
          <>
            <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
            </svg>
            Generating your resume...
          </>
        ) : (
          "✨ Generate Resume"
        )}
      </button>
    </form>
  );
}