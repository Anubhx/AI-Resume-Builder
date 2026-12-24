import { NextResponse } from "next/server";
import { withUser } from "@/lib/api";
import { prisma } from "@/lib/prisma";

type Context = { params: Promise<{ id: string }> };

export const GET = withUser<Context>("Failed to fetch resume", async (_request, userId, { params }) => {
  const { id } = await params;
  const resume = await prisma.resume.findFirst({ where: { id, userId } });
  if (!resume) return NextResponse.json({ error: "Resume not found" }, { status: 404 });

  return NextResponse.json({ resume });
});

export const DELETE = withUser<Context>("Failed to delete resume", async (_request, userId, { params }) => {
  const { id } = await params;
  await prisma.resume.deleteMany({ where: { id, userId } });

  return NextResponse.json({ success: true });
});
