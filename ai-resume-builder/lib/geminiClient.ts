import { GoogleGenerativeAI } from "@google/generative-ai";

if (!process.env.GEMINI_API_KEY) {
  throw new Error("Missing GEMINI_API_KEY in environment variables");
}

const model = new GoogleGenerativeAI(process.env.GEMINI_API_KEY).getGenerativeModel({
  model: "gemini-3.6-flash",
});

export async function writeResume(prompt: string): Promise<string> {
  const { response } = await model.generateContent(prompt);
  const text = toPlainText(response.text());
  if (!text) throw new Error("Gemini returned an empty resume");
  return text;
}

// The prompts ask for plain text, but the model sometimes adds markup anyway.
function toPlainText(text: string): string {
  return text
    .replace(/```(?:html)?/gi, "")
    .replace(/<\/?[a-z][^>]*>/gi, "")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .trim();
}
