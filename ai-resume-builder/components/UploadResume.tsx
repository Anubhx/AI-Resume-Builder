"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDropzone } from "react-dropzone";
import ErrorNote from "@/components/ErrorNote";
import { store } from "@/lib/browserStore";
import { LIMITS } from "@/lib/limits";
import { postJson, readResponse } from "@/lib/postJson";

type Step = "idle" | "reading" | "improving";

const STEP_LABELS: Record<Step, string> = {
  idle: "Drop your resume PDF here",
  reading: "Reading your PDF…",
  improving: "Rewriting your resume…",
};

export default function UploadResume({ userId }: { userId: string }) {
  const [step, setStep] = useState<Step>("idle");
  const [error, setError] = useState("");
  const [fileName, setFileName] = useState("");
  const router = useRouter();
  const busy = step !== "idle";

  const improve = async (file: File) => {
    setError("");
    setFileName(file.name);
    setStep("reading");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const { text } = await readResponse<{ text: string }>(
        await fetch("/api/parse-pdf", { method: "POST", body: formData })
      );

      setStep("improving");
      const { resumeText } = await postJson<{ resumeText: string }>("/api/improve", { resumeText: text });
      store("resume", userId, { text: resumeText, type: "improved" });
      router.push("/result");
    } catch (failure) {
      setError((failure as Error).message);
      setStep("idle");
    }
  };

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    accept: { "application/pdf": [".pdf"] },
    maxFiles: 1,
    maxSize: LIMITS.pdfBytes,
    disabled: busy,
    noClick: true,
    noKeyboard: true,
    onDropAccepted: ([file]) => improve(file),
    onDropRejected: ([{ errors }]) =>
      setError(
        errors[0].code === "file-too-large"
          ? "This PDF is over 4 MB. Try a smaller file."
          : "Choose one PDF file."
      ),
  });

  return (
    <div className="space-y-4">
      <div {...getRootProps()} className={`p-6 sm:p-10 ${isDragActive ? "bg-ink" : "bg-marker"}`}>
        <input {...getInputProps({ "aria-label": "Resume PDF" })} />
        <div className="flex min-h-72 flex-col items-start justify-end bg-paper p-6 sm:p-8">
          <p aria-live="polite" className="text-2xl font-bold leading-tight">
            {STEP_LABELS[step]}
          </p>
          <p className="mt-2 text-soft wrap-anywhere">{busy ? fileName : "PDF with selectable text, up to 4 MB"}</p>
          <button type="button" onClick={open} disabled={busy} className="button mt-6">
            Choose a PDF
          </button>
        </div>
      </div>
      {error && <ErrorNote>{error}</ErrorNote>}
    </div>
  );
}
