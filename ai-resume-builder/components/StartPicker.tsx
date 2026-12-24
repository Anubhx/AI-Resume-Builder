"use client";
import { useState } from "react";
import Link from "next/link";
import ResumeSheet from "@/components/ResumeSheet";
import { SAMPLE_EXCERPTS, SAMPLE_JOB, SAMPLE_NOTES, SAMPLE_OLD_PDF } from "@/lib/sample";

const STARTS = [
  {
    id: "notes",
    label: "Rough notes",
    source: SAMPLE_NOTES,
    result: SAMPLE_EXCERPTS.notes,
    marks: ["Resolve customer tickets", "Built a Python script"],
    href: "/builder",
    action: "Start with notes",
  },
  {
    id: "pdf",
    label: "An old PDF",
    source: SAMPLE_OLD_PDF,
    result: SAMPLE_EXCERPTS.pdf,
    marks: ["Answer customer tickets", "Contributed to", "Built a Python script"],
    href: "/improve",
    action: "Upload a PDF",
  },
  {
    id: "job",
    label: "A job posting",
    source: SAMPLE_JOB,
    result: SAMPLE_EXCERPTS.job,
    marks: ["automate", "help documentation", "Python", "SQL"],
    href: "/tailor",
    action: "Match a job",
  },
] as const;

export default function StartPicker() {
  const [selectedId, setSelectedId] = useState<(typeof STARTS)[number]["id"]>("notes");
  const start = STARTS.find(({ id }) => id === selectedId) ?? STARTS[0];

  return (
    <div>
      <fieldset className="flex flex-wrap gap-2">
        <legend className="sr-only">What are you starting with?</legend>
        {STARTS.map(({ id, label }) => (
          <label
            key={id}
            className="flex min-h-11 cursor-pointer items-center border border-field px-4 font-semibold hover:bg-desk has-checked:border-ink has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-ink"
          >
            <input
              type="radio"
              name="start"
              value={id}
              checked={id === selectedId}
              onChange={() => setSelectedId(id)}
              className="sr-only"
            />
            {label}
          </label>
        ))}
      </fieldset>

      <div className="mt-6 grid lg:grid-cols-[2fr_3fr]">
        <div className="bg-desk p-6 sm:p-10">
          <h3 className="font-semibold">{start.id === "job" ? "The posting" : "What you give it"}</h3>
          <p className="mt-4 text-lg leading-relaxed whitespace-pre-line text-soft">{start.source}</p>
        </div>
        <div className="bg-marker p-4 sm:p-10">
          <h3 className="mb-4 font-semibold">What you get back</h3>
          <ResumeSheet resumeText={start.result} marks={[...start.marks]} className="lg:min-h-[27rem]" />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-soft">Sample person and wording. Yours will differ.</p>
        <Link href={start.href} className="button">
          {start.action}
        </Link>
      </div>
    </div>
  );
}
