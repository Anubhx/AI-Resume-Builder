// /prompts/tailorResume.ts

export function tailorResumePrompt(resumeHTML: string, jobDescription: string): string {
  return `
You are an expert resume writer and ATS optimization specialist. You have been given an existing resume (in HTML format) and a job description. Your task is to rewrite the resume to be perfectly tailored for this specific job.

EXISTING RESUME HTML:
${resumeHTML}

JOB DESCRIPTION:
${jobDescription}

INSTRUCTIONS:
1. Analyze the job description and extract key skills, technologies, responsibilities, and keywords the employer wants.
2. Rewrite the resume summary to directly address what this employer is looking for.
3. Reorder and rewrite bullet points in experience to emphasize the most relevant accomplishments for this role.
4. Naturally incorporate important keywords from the job description throughout the resume for ATS optimization.
5. Adjust the skills section to highlight skills mentioned in the job description first.
6. Do NOT invent new jobs, companies, or degrees — only reframe existing experience.
7. Keep the tone professional, confident, and specific to this role.
8. The output must be a SINGLE self-contained HTML block using only inline styles.
9. No external CSS, no <html>, <head>, or <body> tags.
10. Use the same clean layout: Font: Georgia for headings, Arial for body. Max-width 800px, centered.
11. Section order: Header → Summary → Experience → Education → Skills
12. DO NOT include any explanation, markdown, or text outside the HTML block.

OUTPUT FORMAT:
Return ONLY the raw HTML div block, starting with <div and ending with </div>. Nothing else.
`.trim();
}