import { NextResponse } from "next/server";
import { withUser } from "@/lib/api";
import { prisma } from "@/lib/prisma";

export const GET = withUser("Failed to fetch resumes", async (_request, userId) => {
  const resumes = await prisma.resume.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    select: { id: true, title: true, type: true, createdAt: true },
  });

  return NextResponse.json({ resumes });
});
