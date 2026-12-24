import type { Metadata } from "next";
import Link from "next/link";
import { SignUp } from "@clerk/nextjs";

export const metadata: Metadata = { title: "Create an account" };

export default function SignUpPage() {
  return (
    <main className="flex min-h-svh flex-col items-center gap-10 bg-marker px-5 py-8">
      <Link href="/" className="self-start text-lg font-bold">
        OrbitResume
      </Link>
      <SignUp />
    </main>
  );
}
