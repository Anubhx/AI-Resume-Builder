// /app/api/tailor/route.ts
import { NextResponse } from "next/server";
import { geminiModel } from "@/lib/geminiClient";
import { tailorResumePrompt } from "@/prompts/tailorResume";

export async function POST(request: Request) {
  try {
    const { resumeText, jobDescription } = await request.json() as {
      resumeText: string;
      jobDescription: string;
    };

    if (!resumeText || resumeText.trim().length < 50) {
      return NextResponse.json(
        { error: "No resume found to tailor. Please generate or improve one first." },
        { status: 400 }
      );
    }

    if (!jobDescription || jobDescription.trim().length < 30) {
      return NextResponse.json(
        { error: "Job description is too short. Please paste the full job posting." },
        { status: 400 }
      );
    }

    const prompt = tailorResumePrompt(resumeText, jobDescription);
    const result = await geminiModel.generateContent(prompt);
    const response = await result.response;
    const cleanText = response.text()
      .replace(/```html/gi, "")
      .replace(/```/g, "")
      .replace(/<[^>]*>/g, "")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/style="[^"]*"/g, "")
      .trim();

    return NextResponse.json({ resumeText: cleanText }, { status: 200 });

  } catch (error) {
    console.error("Gemini Tailor Error:", error);
    return NextResponse.json(
      { error: "Failed to tailor resume. Please try again." },
      { status: 500 }
    );
  }
}