"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ErrorNote from "@/components/ErrorNote";
import { store } from "@/lib/browserStore";
import { readResponse } from "@/lib/postJson";
import { isResumeType, type ResumeType } from "@/lib/resume";

type SavedResume = { id: string; title: string; type: string; createdAt: string };

const TYPE_LABELS: Record<ResumeType, string> = {
  generated: "Written from notes",
  improved: "Improved from a PDF",
  tailored: "Matched to a job",
};

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });

export default function ResumeList({ userId }: { userId: string }) {
  const [resumes, setResumes] = useState<SavedResume[]>();
  const [loadFailed, setLoadFailed] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const load = useCallback(
    () =>
      fetch("/api/resumes/list")
        .then((response) => readResponse<{ resumes: SavedResume[] }>(response))
        .then((data) => setResumes(data.resumes))
        .catch(() => setLoadFailed(true)),
    []
  );

  useEffect(() => {
    load();
  }, [load]);

  const retry = () => {
    setLoadFailed(false);
    load();
  };

  const open = async ({ id }: SavedResume) => {
    setError("");
    try {
      const { resume } = await readResponse<{ resume: SavedResume & { content: string } }>(
        await fetch(`/api/resumes/${id}`)
      );
      store("resume", userId, {
        text: resume.content,
        type: isResumeType(resume.type) ? resume.type : "generated",
        savedId: id,
      });
      router.push("/result");
    } catch {
      setError("We couldn’t open that resume. Please try again.");
    }
  };

  const remove = async ({ id, title }: SavedResume) => {
    if (!confirm(`Delete “${title}”? You can’t undo this.`)) return;
    setError("");
    try {
      await readResponse(await fetch(`/api/resumes/${id}`, { method: "DELETE" }));
      setResumes((current) => current?.filter((resume) => resume.id !== id));
    } catch {
      setError(`We couldn’t delete “${title}”. Please try again.`);
    }
  };

  if (loadFailed) {
    return (
      <ErrorNote>
        We couldn’t load your resumes.{" "}
        <button type="button" onClick={retry} className="link font-semibold">
          Load them again
        </button>
      </ErrorNote>
    );
  }

  if (!resumes) return <p className="text-soft">Loading your resumes…</p>;

  if (resumes.length === 0) {
    return (
      <div className="max-w-xl bg-desk p-6 sm:p-8">
        <h2 className="text-2xl font-bold">Nothing saved yet</h2>
        <p className="mt-2 text-soft">Every resume you make here is saved to this list.</p>
        <Link href="/builder" className="button mt-6">
          Write a resume
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {error && <ErrorNote>{error}</ErrorNote>}
      <ul className="border-t border-line">
        {resumes.map((resume) => (
          <li
            key={resume.id}
            className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-line py-4"
          >
            <div className="min-w-0 grow basis-60">
              <h2 className="text-lg font-semibold wrap-anywhere">{resume.title}</h2>
              <p className="text-soft">
                {isResumeType(resume.type) ? TYPE_LABELS[resume.type] : resume.type}, saved{" "}
                {formatDate(resume.createdAt)}
              </p>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => open(resume)}
                aria-label={`Open ${resume.title}`}
                className="button-quiet"
              >
                Open
              </button>
              <button
                type="button"
                onClick={() => remove(resume)}
                aria-label={`Delete ${resume.title}`}
                className="button-quiet text-alert"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
