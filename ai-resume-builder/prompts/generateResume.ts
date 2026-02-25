// /prompts/generateResume.js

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
  name,
  email,
  phone,
  location,
  summary,
  experience,
  education,
  skills,
}: ResumePromptParams) {
  return `
You are an expert professional resume writer with 15+ years of experience helping candidates land jobs at top companies. Your task is to generate a complete, polished, ATS-optimized resume in clean HTML format.

CANDIDATE INFORMATION:
- Full Name: ${name}
- Email: ${email || "Not provided"}
- Phone: ${phone || "Not provided"}
- Location: ${location || "Not provided"}
- Professional Summary Input: ${summary || "Not provided"}
- Work Experience: ${experience || "Not provided"}
- Education: ${education || "Not provided"}
- Skills: ${skills || "Not provided"}

INSTRUCTIONS:
1. Write a compelling 3-4 sentence professional summary that highlights the candidate's value proposition.
2. Rewrite work experience bullets using strong action verbs and quantify achievements where possible (add plausible metrics if not given).
3. Format education cleanly with degree, institution, and year.
4. Organize skills into logical categories (e.g., Languages, Frameworks, Tools).
5. Keep the tone professional, confident, and concise.
6. The output must be a SINGLE self-contained HTML block using only inline styles — no external CSS, no <html>, <head>, or <body> tags.
7. Use a clean, modern single-column layout. Font: Georgia or 'Times New Roman' for headings, Arial for body. Max-width 800px, centered.
8. Section order: Header (name + contact) → Summary → Experience → Education → Skills
9. DO NOT include any explanation, markdown, or text outside the HTML block.
10. DO NOT use Tailwind or any CSS framework classes — only inline styles.

OUTPUT FORMAT:
Return ONLY the raw HTML div block, starting with <div and ending with </div>. Nothing else.
`.trim();
}