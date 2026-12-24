import { NextResponse } from "next/server";
import { BadRequest, readJson, readText, withUser } from "@/lib/api";
import { LIMITS } from "@/lib/limits";
import { prisma } from "@/lib/prisma";
import { isResumeType } from "@/lib/resume";

export const POST = withUser("Failed to save resume", async (request, userId) => {
  const { title, content, type } = await readJson(request);
  if (!isResumeType(type)) throw new BadRequest("Unknown resume type.");

  const resume = await prisma.resume.create({
    data: {
      userId,
      title: readText(title, "Title", { max: LIMITS.shortField }) || `${type} resume`,
      content: readText(content, "Resume text", { min: 1, max: LIMITS.resume }),
      type,
    },
    select: { id: true },
  });

  return NextResponse.json({ resume }, { status: 201 });
});
