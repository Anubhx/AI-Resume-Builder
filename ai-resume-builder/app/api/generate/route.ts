// /app/api/generate/route.js
import { NextResponse } from "next/server";
import { geminiModel } from "@/lib/geminiClient";
import { generateResumePrompt } from "@/prompts/generateResume";

import type { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { name, email, phone, location, summary, experience, education, skills } = body;

    if (!name || !experience) {
      return NextResponse.json(
        { error: "Name and experience are required fields." },
        { status: 400 }
      );
    }

    const prompt = generateResumePrompt({
      name,
      email,
      phone,
      location,
      summary,
      experience,
      education,
      skills,
    });

    const result = await geminiModel.generateContent(prompt);
    const response = await result.response;
    const resumeHTML = response.text();

    // Strip any accidental markdown code fences Gemini might add
    const cleanHTML = resumeHTML
      .replace(/```html/gi, "")
      .replace(/```/g, "")
      .trim();

    return NextResponse.json({ resumeHTML: cleanHTML }, { status: 200 });
  } catch (error) {
    console.error("Gemini API Error:", error);
    return NextResponse.json(
      { error: "Failed to generate resume. Please try again." },
      { status: 500 }
    );
  }
}