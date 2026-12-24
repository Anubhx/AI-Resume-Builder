import type { Metadata } from "next";
import { auth } from "@clerk/nextjs/server";
import PageHeading from "@/components/PageHeading";
import TailorForm from "@/components/TailorForm";

export const metadata: Metadata = { title: "Match a job" };

export default async function TailorPage() {
  const { userId } = await auth.protect();

  return (
    <>
      <PageHeading title="Match your resume to a job">
        Paste the job posting. We’ll bring your most relevant work forward and use the employer’s words where they fit.
      </PageHeading>
      <TailorForm userId={userId} />
    </>
  );
}
