import { NextResponse } from "next/server";
import { extractText } from "unpdf";
import { BadRequest, withUser } from "@/lib/api";
import { LIMITS } from "@/lib/limits";

export const POST = withUser("Failed to read the PDF. Please try again.", async (request) => {
  const formData = await request.formData().catch(() => null);
  const file = formData?.get("file");

  if (!(file instanceof File)) throw new BadRequest("No file uploaded.");
  if (file.size > LIMITS.pdfBytes) throw new BadRequest("This PDF is over 4 MB. Try a smaller file.");

  const bytes = new Uint8Array(await file.arrayBuffer());
  if (new TextDecoder().decode(bytes.subarray(0, 5)) !== "%PDF-") {
    throw new BadRequest("This file is not a PDF.");
  }

  const { text } = await extractText(bytes, { mergePages: true }).catch(() => {
    throw new BadRequest("We couldn't open this PDF. It may be damaged or password protected.");
  });

  if (text.trim().length < 50) {
    throw new BadRequest("We found no text in this PDF. It may be a scanned image.");
  }

  return NextResponse.json({ text });
});
