"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import ErrorNote from "@/components/ErrorNote";
import PageHeading from "@/components/PageHeading";
import ResumeDownloadButton from "@/components/ResumeDownloadButton";
import ResumeSheet from "@/components/ResumeSheet";
import { store, useStored, type CurrentResume } from "@/lib/browserStore";
import { postJson } from "@/lib/postJson";

export default function ResumeResult({ userId }: { userId: string }) {
  const resume = useStored("resume", userId);

  if (resume === undefined) return <p className="text-soft">Loading your resume…</p>;

  if (resume === null) {
    return (
      <>
        <PageHeading title="No resume open">Write a new one, or open one you’ve saved.</PageHeading>
        <div className="flex flex-wrap gap-3">
          <Link href="/builder" className="button">
            Write a resume
          </Link>
          <Link href="/dashboard" className="button-quiet">
            Open my resumes
          </Link>
        </div>
      </>
    );
  }

  return <Result userId={userId} resume={resume} />;
}

function Result({ userId, resume }: { userId: string; resume: CurrentResume }) {
  const [saveState, setSaveState] = useState<"saving" | "saved" | "failed">(
    resume.savedId ? "saved" : "saving"
  );
  const saveStarted = useRef(Boolean(resume.savedId));

  const save = useCallback(async () => {
    try {
      const { resume: saved } = await postJson<{ resume: { id: string } }>("/api/resumes/save", {
        title: `Resume, ${new Date().toLocaleDateString()}`,
        content: resume.text,
        type: resume.type,
      });
      store("resume", userId, { ...resume, savedId: saved.id });
      setSaveState("saved");
    } catch {
      setSaveState("failed");
    }
  }, [resume, userId]);

  useEffect(() => {
    if (saveStarted.current) return;
    saveStarted.current = true;
    save();
  }, [save]);

  const retry = () => {
    setSaveState("saving");
    save();
  };

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-14">
      <div className="lg:sticky lg:top-6">
        <PageHeading title="Your resume is ready" />
        <div className="space-y-6">
          <p className="border-l-4 border-marker pl-4 leading-normal">
            <strong>Read it before you send it.</strong> We tell the AI to use only your facts, but it can still make mistakes.
          </p>
          <div className="flex flex-wrap gap-3">
            <ResumeDownloadButton resumeText={resume.text} />
            <Link href="/tailor" className="button-quiet">
              Match to a job
            </Link>
          </div>
          {saveState === "failed" ? (
            <ErrorNote>
              This resume isn’t saved yet.{" "}
              <button type="button" onClick={retry} className="link font-semibold">
                Save it again
              </button>
            </ErrorNote>
          ) : (
            <p aria-live="polite" className="text-soft">
              {saveState === "saving" ? "Saving…" : "Saved to My resumes."}
            </p>
          )}
          {resume.type === "generated" && (
            <Link href="/builder" className="link inline-block">
              Change my notes
            </Link>
          )}
        </div>
      </div>
      <div className="bg-marker p-3 sm:p-10">
        <ResumeSheet resumeText={resume.text} className="sm:min-h-[60rem]" />
      </div>
    </div>
  );
}
