"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface Resume {
  id: string;
  title: string;
  type: string;
  createdAt: string;
}

const typeColors: Record<string, string> = {
  generated: "bg-indigo-900/40 text-indigo-300 border-indigo-700",
  improved: "bg-green-900/40 text-green-300 border-green-700",
  tailored: "bg-orange-900/40 text-orange-300 border-orange-700",
};

const typeLabels: Record<string, string> = {
  generated: "✨ Generated",
  improved: "📄 Improved",
  tailored: "🎯 Tailored",
};

export default function DashboardPage() {
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      const res = await fetch("/api/resumes/list");
      const data = await res.json();
      setResumes(data.resumes || []);
    } catch (err) {
      console.error("Failed to fetch resumes:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleView = async (id: string) => {
    try {
      const res = await fetch(`/api/resumes/${id}`);
      const data = await res.json();
      localStorage.setItem("resumeText", data.resume.content);
      router.push("/result");
    } catch (err) {
      console.error("Failed to load resume:", err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this resume?")) return;
    try {
      await fetch(`/api/resumes/${id}`, { method: "DELETE" });
      setResumes(resumes.filter((r) => r.id !== id));
    } catch (err) {
      console.error("Failed to delete:", err);
    }
  };

  return (
    <main className="min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <div className="border-b border-slate-800 px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-indigo-400 font-bold text-lg hover:text-indigo-300 transition">
          ✦ OrbitResume
        </Link>
        <Link
          href="/builder"
          className="px-4 py-2 text-sm rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition"
        >
          + New Resume
        </Link>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white">My Resumes</h1>
          <p className="text-slate-400 text-sm mt-1">All your saved resumes in one place.</p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-32 bg-slate-800 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : resumes.length === 0 ? (
          <div className="text-center py-24 border-2 border-dashed border-slate-700 rounded-2xl">
            <p className="text-4xl mb-4">📄</p>
            <p className="text-slate-400 mb-6">No resumes yet. Create your first one!</p>
            <Link
              href="/builder"
              className="px-6 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition"
            >
              ✨ Build My Resume
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {resumes.map((resume) => (
              <div
                key={resume.id}
                className="bg-slate-800/50 border border-slate-700 rounded-2xl p-5 flex flex-col gap-3 hover:border-indigo-600 transition"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-white font-semibold text-sm leading-snug">{resume.title}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full border shrink-0 ${typeColors[resume.type] || typeColors.generated}`}>
                    {typeLabels[resume.type] || resume.type}
                  </span>
                </div>
                <p className="text-slate-500 text-xs">
                  {new Date(resume.createdAt).toLocaleDateString("en-US", {
                    year: "numeric", month: "short", day: "numeric",
                  })}
                </p>
                <div className="flex gap-2 mt-1">
                  <button
                    onClick={() => handleView(resume.id)}
                    className="flex-1 px-3 py-2 text-xs rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition"
                  >
                    View & Export
                  </button>
                  <button
                    onClick={() => handleDelete(resume.id)}
                    className="px-3 py-2 text-xs rounded-lg border border-slate-600 text-slate-400 hover:bg-red-900/30 hover:border-red-700 hover:text-red-400 transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}