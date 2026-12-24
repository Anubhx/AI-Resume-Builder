"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ErrorNote from "@/components/ErrorNote";
import ResumeSheet from "@/components/ResumeSheet";
import { store, useStored } from "@/lib/browserStore";
import { LIMITS } from "@/lib/limits";
import { postJson } from "@/lib/postJson";

export default function TailorForm({ userId }: { userId: string }) {
  const resume = useStored("resume", userId);
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  if (resume === undefined) return <p className="text-soft">Loading your resume…</p>;

  if (resume === null) {
    return (
      <div className="max-w-xl bg-desk p-6 sm:p-8">
        <h2 className="text-2xl font-bold">Choose a resume first</h2>
        <p className="mt-2 text-soft">Open one you’ve saved, or make a new one. Then come back here.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/dashboard" className="button">
            Open my resumes
          </Link>
          <Link href="/builder" className="button-quiet">
            Write a new one
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { resumeText } = await postJson<{ resumeText: string }>("/api/tailor", {
        resumeText: resume.text,
        jobDescription,
      });
      store("resume", userId, { text: resumeText, type: "tailored" });
      router.push("/result");
    } catch (failure) {
      setError((failure as Error).message);
      setLoading(false);
    }
  };

  return (
    <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="job" className="mb-1 block font-semibold">
            Job posting
          </label>
          <p id="job-hint" className="mb-2 text-soft">
            Paste all of it, including the requirements.
          </p>
          <textarea
            id="job"
            value={jobDescription}
            onChange={(event) => setJobDescription(event.target.value)}
            rows={16}
            minLength={30}
            maxLength={LIMITS.jobDescription}
            required
            aria-describedby="job-hint"
            className="field resize-y"
          />
        </div>
        {error && <ErrorNote>{error}</ErrorNote>}
        <button type="submit" disabled={loading} className="button w-full sm:w-auto">
          {loading ? "Matching your resume…" : "Match my resume"}
        </button>
      </form>

      <aside aria-label="Resume to match" className="bg-marker p-6">
        <ResumeSheet resumeText={resume.text} className="max-h-96 overflow-hidden lg:max-h-none" />
        <p className="mt-4 font-semibold">
          We’ll start from this resume.{" "}
          <Link href="/dashboard" className="link">
            Use another
          </Link>
        </p>
      </aside>
    </div>
  );
}
