import type { Metadata } from "next";
import { auth } from "@clerk/nextjs/server";
import PageHeading from "@/components/PageHeading";
import UploadResume from "@/components/UploadResume";

export const metadata: Metadata = { title: "Improve a resume" };

export default async function ImprovePage() {
  const { userId } = await auth.protect();

  return (
    <>
      <PageHeading title="Improve the resume you have">
        Upload your old PDF. We’ll fix the wording and layout, and save the new version to your account. The PDF itself isn’t kept.
      </PageHeading>
      <UploadResume userId={userId} />
    </>
  );
}
