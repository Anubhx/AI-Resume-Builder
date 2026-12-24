import { NextResponse } from "next/server";
import { readJson, readText, withUser } from "@/lib/api";
import { writeResume } from "@/lib/geminiClient";
import { LIMITS } from "@/lib/limits";
import { generateResumePrompt } from "@/prompts/generateResume";

export const POST = withUser("Failed to generate resume. Please try again.", async (request) => {
  const body = await readJson(request);
  const short = { max: LIMITS.shortField };
  const long = { max: LIMITS.longField };

  const prompt = generateResumePrompt({
    name: readText(body.name, "Your name", { min: 1, ...short }),
    email: readText(body.email, "Email", short),
    phone: readText(body.phone, "Phone", short),
    location: readText(body.location, "Location", short),
    summary: readText(body.summary, "Summary", long),
    experience: readText(body.experience, "Work experience", { min: 1, max: LIMITS.experience }),
    education: readText(body.education, "Education", long),
    skills: readText(body.skills, "Skills", long),
  });

  return NextResponse.json({ resumeText: await writeResume(prompt) });
});
