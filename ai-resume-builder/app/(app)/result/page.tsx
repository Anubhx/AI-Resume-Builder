import type { Metadata } from "next";
import { auth } from "@clerk/nextjs/server";
import ResumeResult from "@/components/ResumeResult";

export const metadata: Metadata = { title: "Your resume" };

export default async function ResultPage() {
  const { userId } = await auth.protect();
  return <ResumeResult userId={userId} />;
}
