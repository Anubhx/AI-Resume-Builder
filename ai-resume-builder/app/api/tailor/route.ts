import { NextResponse } from "next/server";
import { readJson, readText, withUser } from "@/lib/api";
import { writeResume } from "@/lib/geminiClient";
import { LIMITS } from "@/lib/limits";
import { tailorResumePrompt } from "@/prompts/tailorResume";

export const POST = withUser("Failed to tailor resume. Please try again.", async (request) => {
  const body = await readJson(request);
  const resumeText = readText(body.resumeText, "Resume text", { min: 50, max: LIMITS.resume });
  const jobDescription = readText(body.jobDescription, "The job posting", {
    min: 30,
    max: LIMITS.jobDescription,
  });

  return NextResponse.json({
    resumeText: await writeResume(tailorResumePrompt(resumeText, jobDescription)),
  });
});
