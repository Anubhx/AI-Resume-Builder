"use client";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import ErrorNote from "@/components/ErrorNote";
import ResumeSheet from "@/components/ResumeSheet";
import { store, useStored, type ResumeDraft } from "@/lib/browserStore";
import { LIMITS } from "@/lib/limits";
import { postJson } from "@/lib/postJson";

const EMPTY: ResumeDraft = {
  name: "",
  email: "",
  phone: "",
  location: "",
  summary: "",
  experience: "",
  education: "",
  skills: "",
};

const CONTACT_FIELDS = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name", required: true },
  { name: "email", label: "Email", type: "email", autoComplete: "email", required: false },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", required: false },
  { name: "location", label: "Location", type: "text", autoComplete: "address-level2", required: false },
] as const;

const NOTE_FIELDS = [
  {
    name: "experience",
    label: "Work experience",
    hint: "Job, company and dates, then what you did. Rough notes are fine.",
    placeholder: "Support engineer, Fernway Software, 2021 to now\n- answer billing and login tickets\n- wrote the help docs",
    rows: 9,
    max: LIMITS.experience,
    required: true,
  },
  {
    name: "education",
    label: "Education",
    placeholder: "BSc Computer Science, Pune University, 2020",
    rows: 2,
    max: LIMITS.longField,
    required: false,
  },
  {
    name: "skills",
    label: "Skills",
    placeholder: "Python, SQL, Zendesk",
    rows: 2,
    max: LIMITS.longField,
    required: false,
  },
  {
    name: "summary",
    label: "Summary",
    hint: "Leave this empty and we’ll write one from your experience.",
    placeholder: "",
    rows: 3,
    max: LIMITS.longField,
    required: false,
  },
] as const;

function draftToText(draft: ResumeDraft) {
  const contact = [draft.email, draft.phone, draft.location].filter(Boolean).join(" | ");
  const section = (title: string, body: string) => body.trim() && `${title}\n${body}`;

  return [
    draft.name || "Your name",
    contact || "Email | Phone | Location",
    section("SUMMARY", draft.summary),
    section("EXPERIENCE", draft.experience),
    section("EDUCATION", draft.education),
    section("SKILLS", draft.skills),
  ]
    .filter(Boolean)
    .join("\n");
}

export default function ResumeForm({ userId }: { userId: string }) {
  const savedDraft = useStored("draft", userId);
  return (
    <DraftForm
      key={savedDraft === undefined ? "loading" : "ready"}
      userId={userId}
      initialDraft={savedDraft ?? EMPTY}
    />
  );
}

function DraftForm({ userId, initialDraft }: { userId: string; initialDraft: ResumeDraft }) {
  const [draft, setDraft] = useState(initialDraft);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...draft, [event.target.name]: event.target.value };
    setDraft(next);
    store("draft", userId, next);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { resumeText } = await postJson<{ resumeText: string }>("/api/generate", draft);
      store("resume", userId, { text: resumeText, type: "generated" });
      router.push("/result");
    } catch (failure) {
      setError((failure as Error).message);
      setLoading(false);
    }
  };

  return (
    <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
          {CONTACT_FIELDS.map(({ name, label, ...input }) => (
            <div key={name}>
              <FieldLabel name={name} label={label} required={input.required} />
              <input
                id={name}
                name={name}
                value={draft[name]}
                onChange={handleChange}
                maxLength={LIMITS.shortField}
                className="field"
                {...input}
              />
            </div>
          ))}
        </div>

        {NOTE_FIELDS.map((field) => (
          <div key={field.name}>
            <FieldLabel name={field.name} label={field.label} required={field.required} />
            {"hint" in field && (
              <p id={`${field.name}-hint`} className="mb-2 text-soft">
                {field.hint}
              </p>
            )}
            <textarea
              id={field.name}
              name={field.name}
              value={draft[field.name]}
              onChange={handleChange}
              placeholder={field.placeholder}
              rows={field.rows}
              maxLength={field.max}
              required={field.required}
              aria-describedby={"hint" in field ? `${field.name}-hint` : undefined}
              className="field resize-y"
            />
          </div>
        ))}

        {error && <ErrorNote>{error}</ErrorNote>}

        <button type="submit" disabled={loading} className="button w-full sm:w-auto">
          {loading ? "Writing your resume…" : "Write my resume"}
        </button>
      </form>

      <aside aria-label="Your notes on a page" className="sticky top-6 hidden bg-marker p-6 lg:block">
        <ResumeSheet resumeText={draftToText(draft)} className="aspect-[210/297] overflow-hidden" />
        <p className="mt-4 font-semibold">Your notes, before the rewrite</p>
      </aside>
    </div>
  );
}

function FieldLabel({ name, label, required }: { name: string; label: string; required: boolean }) {
  return (
    <label htmlFor={name} className="mb-1 block font-semibold">
      {label} {!required && <span className="font-normal text-soft">(optional)</span>}
    </label>
  );
}
