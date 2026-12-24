import type { Metadata } from "next";
import { auth } from "@clerk/nextjs/server";
import PageHeading from "@/components/PageHeading";
import ResumeForm from "@/components/ResumeForm";

export const metadata: Metadata = { title: "Write a resume" };

export default async function BuilderPage() {
  const { userId } = await auth.protect();

  return (
    <>
      <PageHeading title="Write a resume from your notes">
        Put down what you remember. We’ll turn it into a one-page resume.
      </PageHeading>
      <ResumeForm userId={userId} />
    </>
  );
}
