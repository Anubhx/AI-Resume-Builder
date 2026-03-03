import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { title, content, type } = await req.json();

    if (!content || !type) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const resume = await prisma.resume.create({
      data: {
        userId,
        title: title || `${type} resume`,
        content,
        type,
      },
    });

    return NextResponse.json({ resume }, { status: 201 });
  } catch (error) {
    console.error("Save resume error:", error);
    return NextResponse.json({ error: "Failed to save resume" }, { status: 500 });
  }
}