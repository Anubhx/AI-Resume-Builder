// /components/UploadResume.jsx
"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { useRouter } from "next/navigation";

type Status = "idle" | "reading" | "improving" | "done" | "error";

export default function UploadResume() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [fileName, setFileName] = useState("");
  const router = useRouter();

  const processFile = async (file: File) => {
    setFileName(file.name);
    setStatus("reading");
    setErrorMsg("");

    try {
      // Read PDF as ArrayBuffer and extract text via pdf-parse API
      const formData = new FormData();
      formData.append("file", file);

      const parseRes = await fetch("/api/parse-pdf", {
        method: "POST",
        body: formData,
      });

      const parseData = await parseRes.json();

      if (!parseRes.ok) {
        setErrorMsg(parseData.error || "Failed to read PDF.");
        setStatus("error");
        return;
      }

      setStatus("improving");

      const improveRes = await fetch("/api/improve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeText: parseData.text }),
      });

      const improveData = await improveRes.json();

      if (!improveRes.ok) {
        setErrorMsg(improveData.error || "Failed to improve resume.");
        setStatus("error");
        return;
      }

      localStorage.setItem("resumeHTML", improveData.resumeHTML);
      setStatus("done");
      router.push("/result");
    } catch (err) {
      setErrorMsg("Something went wrong. Please try again.");
      setStatus("error");
    }
  };

  // eslint-disable-next-line react-hooks/preserve-manual-memoization
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      processFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"] },
    maxFiles: 1,
    disabled: status === "reading" || status === "improving",
  });

  const statusMessages = {
    reading: "Reading your PDF...",
    improving: "Gemini is rewriting your resume...",
    done: "Done! Redirecting...",
  };

  return (
    <div className="w-full">
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-2xl px-6 py-14 text-center cursor-pointer transition-colors duration-200
          ${isDragActive ? "border-indigo-500 bg-indigo-900/20" : "border-slate-600 hover:border-indigo-500 hover:bg-slate-800/60"}
          ${status === "reading" || status === "improving" ? "cursor-not-allowed opacity-60" : ""}
        `}
      >
        <input {...getInputProps()} />

        {status === "idle" || status === "error" ? (
          <>
            <div className="text-4xl mb-4">📄</div>
            <p className="text-white font-semibold text-base mb-1">
              {isDragActive ? "Drop your PDF here" : "Drag & drop your resume PDF"}
            </p>
            <p className="text-slate-500 text-sm">or click to browse — PDF files only</p>
          </>
        ) : (
          <>
            <div className="flex items-center justify-center mb-4">
              <svg className="animate-spin h-8 w-8 text-indigo-400" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
              </svg>
            <p className="text-indigo-300 font-medium">{statusMessages[status as keyof typeof statusMessages]}</p>
            </div>
            <p className="text-indigo-300 font-medium">{statusMessages[status]}</p>
            {fileName && <p className="text-slate-500 text-xs mt-1">{fileName}</p>}
          </>
        )}
      </div>

      {status === "error" && errorMsg && (
        <p className="mt-3 text-red-400 text-sm bg-red-900/20 border border-red-800 rounded-lg px-4 py-2">
          {errorMsg}
        </p>
      )}
    </div>
  );
}