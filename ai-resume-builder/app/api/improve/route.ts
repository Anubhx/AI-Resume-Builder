import { NextResponse } from "next/server";
import { readJson, readText, withUser } from "@/lib/api";
import { writeResume } from "@/lib/geminiClient";
import { LIMITS } from "@/lib/limits";
import { improveResumePrompt } from "@/prompts/improveResume";

export const POST = withUser("Failed to improve resume. Please try again.", async (request) => {
  const body = await readJson(request);
  const resumeText = readText(body.resumeText, "Resume text", { min: 50, max: LIMITS.resume });

  return NextResponse.json({ resumeText: await writeResume(improveResumePrompt(resumeText)) });
});
