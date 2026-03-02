"use client";

export default function ResumeViewer({ resumeText }: { resumeText: string }) {
  if (!resumeText) return null;

  const lines = resumeText.split("\n");

  return (
    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
      <div className="p-10 font-sans text-gray-900 max-w-3xl mx-auto">
        {lines.map((line, i) => {
          const trimmed = line.trim();
          if (!trimmed) return <div key={i} className="h-2" />;
          if (trimmed === "---") return null;

          if (i === 0)
            return <h1 key={i} className="text-2xl font-bold text-gray-900 mb-1">{trimmed}</h1>;

          if (i === 1)
            return <p key={i} className="text-sm text-gray-500 mb-4 border-b-2 border-indigo-500 pb-3">{trimmed}</p>;

          if (trimmed.match(/^(PROFESSIONAL SUMMARY|EXPERIENCE|EDUCATION|SKILLS)/i))
            return <h2 key={i} className="text-xs font-bold text-indigo-600 uppercase tracking-widest mt-6 mb-2 border-b border-gray-200 pb-1">{trimmed}</h2>;

          if (trimmed.startsWith("•") || trimmed.startsWith("-"))
            return <p key={i} className="text-sm text-gray-700 ml-4 mb-1">• {trimmed.replace(/^[•\-]\s*/, "")}</p>;

          if (trimmed.includes("—") || trimmed.includes("|"))
            return <p key={i} className="text-sm font-semibold text-gray-800 mt-3">{trimmed}</p>;

          return <p key={i} className="text-sm text-gray-600 mb-1">{trimmed}</p>;
        })}
      </div>
    </div>
  );
}