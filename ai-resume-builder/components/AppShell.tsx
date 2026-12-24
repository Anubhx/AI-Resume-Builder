"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserButton } from "@clerk/nextjs";

const LINKS = [
  { href: "/builder", label: "Write" },
  { href: "/improve", label: "Improve" },
  { href: "/tailor", label: "Match a job" },
  { href: "/dashboard", label: "My resumes" },
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <>
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 px-5 sm:px-8">
          <Link href="/" className="py-4 text-lg font-bold">
            OrbitResume
          </Link>
          <div className="ml-auto flex h-11 items-center sm:order-last">
            <UserButton />
          </div>
          <nav aria-label="Main" className="-mx-2 flex w-full overflow-x-auto sm:mx-0 sm:w-auto">
            {LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                className="flex min-h-11 items-center whitespace-nowrap border-b-4 border-transparent px-2 text-soft hover:text-ink aria-[current=page]:border-marker aria-[current=page]:font-semibold aria-[current=page]:text-ink sm:min-h-15 sm:px-3"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">{children}</main>
    </>
  );
}
