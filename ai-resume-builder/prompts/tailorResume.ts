import { FACT_RULES } from "@/prompts/factRules";

export function tailorResumePrompt(resumeText: string, jobDescription: string): string {
  return `
You are an expert resume writer and ATS optimization specialist.

CRITICAL OUTPUT RULE — READ THIS FIRST:
You must output PLAIN TEXT ONLY. No HTML tags. No CSS. No markdown. No code fences. No backticks.
Do NOT use <div>, <p>, <h1>, <ul>, <li>, or ANY HTML tag whatsoever.
Start your response directly with the candidate's full name. Nothing before it.

EXISTING RESUME:
${resumeText}

JOB DESCRIPTION:
${jobDescription}

${FACT_RULES}

WRITING INSTRUCTIONS:
1. Analyze the job description and extract key skills, technologies, and keywords the employer wants.
2. Rewrite the summary to directly address what this employer is looking for.
3. Rewrite bullet points to emphasize the most relevant accomplishments for this role.
4. Use the job description's wording for work and skills the resume already shows. Leave out keywords the resume does not support.
5. List the candidate's skills that match the job description first.
6. Do NOT invent new jobs, companies, or degrees — only reframe existing experience.
7. Make sure the output is clean and free of any formatting artifacts.
8. Make sure the output is in English, regardless of the input language.
9. Ensure the tailored resume content can fit into a single page.

OUTPUT FORMAT (follow exactly, plain text only):
[FULL NAME]
[Email] | [Phone] | [Location]

PROFESSIONAL SUMMARY
---
2-3 sentence summary tailored to this specific job.

EXPERIENCE
---
[Job Title] — [Company] | [Start Date] – [End Date]
- Bullet point tailored to job requirements
- Bullet point tailored to job requirements

EDUCATION
---
[Degree] — [Institution] | [Year]

SKILLS
---
[Category]: skill1, skill2, skill3
`.trim();
}
