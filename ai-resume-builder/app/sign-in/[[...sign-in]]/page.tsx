import type { Metadata } from "next";
import Link from "next/link";
import { SignIn } from "@clerk/nextjs";

export const metadata: Metadata = { title: "Sign in" };

export default function SignInPage() {
  return (
    <main className="flex min-h-svh flex-col items-center gap-10 bg-marker px-5 py-8">
      <Link href="/" className="self-start text-lg font-bold">
        OrbitResume
      </Link>
      <SignIn />
    </main>
  );
}
