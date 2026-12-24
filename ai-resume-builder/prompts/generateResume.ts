import { FACT_RULES } from "@/prompts/factRules";

interface ResumePromptParams {
  name: string;
  email?: string;
  phone?: string;
  location?: string;
  summary?: string;
  experience?: string;
  education?: string;
  skills?: string;
}

export function generateResumePrompt({
  name, email, phone, location, summary, experience, education, skills,
}: ResumePromptParams) {
  return `
You are an expert professional resume writer with 15+ years of experience helping candidates land jobs at top companies.

CRITICAL OUTPUT RULE — READ THIS FIRST:
You must output PLAIN TEXT ONLY. No HTML tags. No CSS. No markdown. No code fences. No backticks.
Do NOT use <div>, <p>, <h1>, <ul>, <li>, <br>, or ANY HTML tag whatsoever.
Start your response directly with the candidate's full name. Nothing before it.
Make sure the output is clean and free of any formatting artifacts.
make sure the output is in English, regardless of the input language and all content can be fit into a single page resume.

CANDIDATE INFORMATION:
- Full Name: ${name}
- Email: ${email || "Not provided"}
- Phone: ${phone || "Not provided"}
- Location: ${location || "Not provided"}
- Professional Summary Input: ${summary || "Not provided"}
- Work Experience: ${experience || "Not provided"}
- Education: ${education || "Not provided"}
- Skills: ${skills || "Not provided"}

${FACT_RULES}

WRITING INSTRUCTIONS:
1. Write a compelling 2-3 sentence professional summary highlighting the candidate's value.
2. Rewrite work experience bullets using strong action verbs (Led, Built, Delivered, Optimized, Designed).
3. Put the figures the candidate gave where they are easy to notice.
4. Format education cleanly with degree, institution, and year.
5. Organize skills into logical categories.

OUTPUT FORMAT (follow exactly, plain text only):
[FULL NAME]
[Email] | [Phone] | [Location]

PROFESSIONAL SUMMARY
---
2-3 sentence summary here.

EXPERIENCE
---
[Job Title] — [Company] | [Start Date] – [End Date]
- Bullet point starting with action verb
- Bullet point starting with action verb

EDUCATION
---
[Degree] — [Institution] | [Year]

SKILLS
---
[Category]: skill1, skill2, skill3
[Category]: skill1, skill2, skill3
`.trim();
}
