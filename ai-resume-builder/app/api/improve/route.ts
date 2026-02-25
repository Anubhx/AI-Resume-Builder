// /app/api/improve/route.ts
import { NextResponse } from "next/server";
import { geminiModel } from "@/lib/geminiClient";
import { improveResumePrompt } from "@/prompts/improveResume";

export async function POST(request: Request) {
  try {
    const { resumeText } = await request.json() as { resumeText: string };

    if (!resumeText || resumeText.trim().length < 50) {
      return NextResponse.json(
        { error: "Resume text is too short or empty." },
        { status: 400 }
      );
    }

    const prompt = improveResumePrompt(resumeText);
    const result = await geminiModel.generateContent(prompt);
    const response = await result.response;
    const resumeHTML = response.text();

    const cleanHTML = resumeHTML
      .replace(/```html/gi, "")
      .replace(/```/g, "")
      .trim();

    return NextResponse.json({ resumeHTML: cleanHTML }, { status: 200 });
  } catch (error) {
    console.error("Gemini Improve Error:", error);
    return NextResponse.json(
      { error: "Failed to improve resume. Please try again." },
      { status: 500 }
    );
  }
}