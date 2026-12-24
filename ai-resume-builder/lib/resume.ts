export const RESUME_TYPES = ["generated", "improved", "tailored"] as const;
export type ResumeType = (typeof RESUME_TYPES)[number];

export function isResumeType(value: unknown): value is ResumeType {
  return RESUME_TYPES.includes(value as ResumeType);
}

export type ResumeLine = {
  kind: "name" | "contact" | "heading" | "role" | "bullet" | "text";
  text: string;
};

const HEADINGS = new Set([
  "SUMMARY",
  "PROFESSIONAL SUMMARY",
  "EXPERIENCE",
  "WORK EXPERIENCE",
  "PROJECTS",
  "EDUCATION",
  "SKILLS",
  "CERTIFICATIONS",
  "AWARDS",
  "LANGUAGES",
]);
const SECTIONS_WITH_ROLES = new Set(["EXPERIENCE", "WORK EXPERIENCE", "PROJECTS", "EDUCATION"]);

/** Shared by the on-screen sheet and the PDF, so both always read the text the same way. */
export function parseResume(resumeText: string): ResumeLine[] {
  const lines = resumeText
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line && !/^-{3,}$/.test(line));

  let section = "";
  return lines.map((line, index) => {
    if (index === 0) return { kind: "name", text: line };

    const heading = line.replace(/:$/, "").toUpperCase();
    if (HEADINGS.has(heading)) {
      section = heading;
      return { kind: "heading", text: heading };
    }
    if (index === 1) return { kind: "contact", text: line };
    if (/^[•*-]\s/.test(line)) return { kind: "bullet", text: line.slice(1).trim() };
    if (SECTIONS_WITH_ROLES.has(section) && /[—|]/.test(line)) return { kind: "role", text: line };
    return { kind: "text", text: line };
  });
}
