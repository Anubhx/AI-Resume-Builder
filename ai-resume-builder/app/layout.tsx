import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

const schibsted = Schibsted_Grotesk({ variable: "--font-schibsted", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "OrbitResume: turn rough notes into a resume", template: "%s | OrbitResume" },
  description:
    "Write a resume from rough notes, improve an old PDF, or match your resume to a job posting. Export a PDF with real text.",
};

const clerkAppearance = {
  variables: {
    colorPrimary: "#17181a",
    colorText: "#17181a",
    borderRadius: "0px",
    fontFamily: "var(--font-schibsted), sans-serif",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <ClerkProvider appearance={clerkAppearance} afterSignOutUrl="/">
      <html lang="en" className={schibsted.variable}>
        <body className="antialiased">{children}</body>
      </html>
    </ClerkProvider>
  );
}
