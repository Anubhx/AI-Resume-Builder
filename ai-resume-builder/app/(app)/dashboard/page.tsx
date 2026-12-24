import type { Metadata } from "next";
import { auth } from "@clerk/nextjs/server";
import PageHeading from "@/components/PageHeading";
import ResumeList from "@/components/ResumeList";

export const metadata: Metadata = { title: "My resumes" };

export default async function DashboardPage() {
  const { userId } = await auth.protect();

  return (
    <>
      <PageHeading title="My resumes">
        Open one to export it or match it to a job.
      </PageHeading>
      <ResumeList userId={userId} />
    </>
  );
}
