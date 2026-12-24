import { FACT_RULES } from "@/prompts/factRules";

export function improveResumePrompt(rawText: string): string {
  return `
You are an expert professional resume writer with 15+ years of experience.

CRITICAL OUTPUT RULE — READ THIS FIRST:
You must output PLAIN TEXT ONLY. No HTML tags. No CSS. No markdown. No code fences. No backticks.
Do NOT use <div>, <p>, <h1>, <ul>, <li>, or ANY HTML tag whatsoever.
Start your response directly with the candidate's full name. Nothing before it.

ORIGINAL RESUME TEXT:
${rawText}

${FACT_RULES}

WRITING INSTRUCTIONS:
1. Fix all formatting, grammar, and spelling issues.
2. Rewrite bullet points using strong action verbs (Led, Built, Optimized, Delivered).
3. Put the figures already in the resume where they are easy to notice.
4. Strengthen the professional summary to be compelling and concise (2-3 sentences).
5. Organize skills into logical categories.
6. Keep all the same jobs, companies, dates, and education — do not invent new positions.
7. Make sure the output is clean and free of any formatting artifacts.
8. Make sure the output is in English, regardless of the input language.
9. Ensure the improved resume content can fit into a single page.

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
`.trim();
}
