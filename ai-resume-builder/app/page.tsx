import Link from "next/link";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import ResumeSheet from "@/components/ResumeSheet";
import StartPicker from "@/components/StartPicker";
import { SAMPLE_EXCERPTS, SAMPLE_RESUME } from "@/lib/sample";

const DATA_FACTS = [
  { what: "Your notes and job postings", where: "Sent to Google Gemini to write the resume. We don’t save them to your account." },
  { what: "The PDF you upload", where: "Read once for its text, which goes to Gemini. The file isn’t kept." },
  { what: "Your finished resumes", where: "Saved to your account until you delete them." },
];

const HEADING = "text-4xl font-bold leading-[1.02] tracking-[-0.025em] text-balance sm:text-6xl";

export default function HomePage() {
  return (
    <main>
      <section className="relative grid lg:min-h-svh lg:grid-cols-[38fr_62fr] lg:grid-rows-[auto_1fr_auto]">
        <nav aria-label="Main" className="flex items-center gap-6 px-5 py-5 sm:px-8 lg:col-start-1 lg:row-start-1 lg:px-12 lg:py-8">
          <Link href="/" className="text-lg font-bold">
            OrbitResume
          </Link>
          <SignedOut>
            <SignInButton mode="modal">
              <button type="button" className="link ml-auto min-h-11 lg:ml-0">
                Sign in
              </button>
            </SignInButton>
          </SignedOut>
          <SignedIn>
            <Link href="/dashboard" className="link ml-auto flex min-h-11 items-center lg:ml-0">
              My resumes
            </Link>
            <UserButton />
          </SignedIn>
        </nav>

        <div
          aria-hidden="true"
          className="h-[46svh] overflow-hidden bg-marker px-5 pt-8 sm:px-16 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:h-auto lg:max-h-svh lg:pt-16 lg:pr-0 lg:pl-20"
        >
          <ResumeSheet
            resumeText={SAMPLE_RESUME}
            marks={["Resolve customer tickets", "Wrote the help docs", "Built a Python script"]}
            className="min-h-full lg:w-[62rem]"
          />
        </div>

        <h1 className="relative z-10 bg-marker px-5 pt-6 pb-7 text-[clamp(2.75rem,6.6vw,7rem)] font-bold leading-[0.98] tracking-[-0.03em] sm:px-8 lg:col-span-2 lg:col-start-1 lg:row-start-3 lg:w-fit lg:px-12 lg:pt-10 lg:pb-12">
          Turn rough notes <br className="hidden sm:inline" />
          into a resume
        </h1>

        <div className="px-5 pt-5 pb-4 sm:px-8 lg:col-start-1 lg:row-start-2 lg:self-end lg:px-12 lg:pb-10">
          <p className="max-w-[34ch] text-lg leading-normal text-soft lg:text-xl">
            Write down what you did. Get back a clean page you can check, export and send.
          </p>
          <Link href="/builder" className="button mt-6 text-lg">
            Write my resume
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-24 sm:px-8 lg:px-12 lg:pt-36">
        <h2 className={`${HEADING} mb-8 max-w-[16ch]`}>Start with whatever you have</h2>
        <StartPicker />
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-28 sm:px-8 lg:px-12 lg:pt-44">
        <h2 className="text-xl font-semibold">One line, before and after</h2>
        <p className="mt-6 text-3xl leading-tight text-soft sm:text-5xl">
          made a python script that sorts tickets by topic
        </p>
        <p className="mt-6 text-3xl font-bold leading-[1.12] tracking-[-0.02em] sm:text-6xl lg:ml-[16%]">
          <mark className="marked">Built</mark> a Python script that sorts{" "}
          <mark className="marked">incoming</mark> tickets by topic
        </p>
      </section>

      <section className="mt-28 bg-ink text-paper lg:mt-44">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-28">
          <h2 className={HEADING}>Your facts, better words</h2>
          <div className="max-w-[46ch] space-y-5 self-end text-lg leading-relaxed">
            <p>
              We tell the AI to use only the jobs, skills and numbers you give it. If you didn’t mention a figure, it
              shouldn’t add one.
            </p>
            <p>AI still makes mistakes. Read every line before you send it, and don’t send one you can’t explain.</p>
          </div>
        </div>
      </section>

      <section className="bg-marker">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[3fr_2fr] lg:gap-20 lg:px-12 lg:py-32">
          <ResumeSheet resumeText={SAMPLE_RESUME} className="lg:aspect-[210/297]" />
          <div>
            <h2 className={HEADING}>The PDF is real text</h2>
            <p className="mt-6 max-w-[38ch] text-lg leading-relaxed">
              Select a line on this sample page. The PDF works the same way, so hiring software can read the words
              instead of guessing from a picture.
            </p>
            <p className="mt-4 max-w-[38ch] text-lg leading-relaxed">One column, A4, no icons or charts.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-24 sm:px-8 lg:px-12 lg:pt-40">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2 className={HEADING}>Keep a version for each job</h2>
          <p className="max-w-[48ch] text-lg leading-relaxed text-soft">
            Every resume you make is saved to your account. Match one to a new posting and the original stays as it
            was.
          </p>
        </div>
        <div className="mt-10 grid gap-8 bg-desk p-4 sm:p-10 md:grid-cols-2">
          <figure className="flex flex-col">
            <ResumeSheet resumeText={SAMPLE_EXCERPTS.notes} className="grow" />
            <figcaption className="mt-3 font-semibold">Your original</figcaption>
          </figure>
          <figure className="flex flex-col">
            <ResumeSheet
              resumeText={SAMPLE_EXCERPTS.job}
              marks={["automate ticket sorting", "help documentation"]}
              className="grow"
            />
            <figcaption className="mt-3 font-semibold">Matched to an automation-heavy job</figcaption>
          </figure>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-24 sm:px-8 lg:px-12 lg:pt-40">
        <h2 className="text-3xl font-bold tracking-[-0.02em] sm:text-4xl">Where your information goes</h2>
        <dl className="mt-8 border-t border-line">
          {DATA_FACTS.map(({ what, where }) => (
            <div key={what} className="grid gap-1 border-b border-line py-5 text-lg md:grid-cols-[1fr_2fr] md:gap-8">
              <dt className="font-semibold">{what}</dt>
              <dd className="text-soft">{where}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-28 sm:px-8 lg:px-12 lg:py-44">
        <h2 className="text-5xl font-bold leading-[0.98] tracking-[-0.03em] sm:text-7xl lg:text-8xl">
          Start with one job you’ve had
        </h2>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link href="/builder" className="button text-lg">
            Write my resume
          </Link>
          <p className="text-soft">Free. You’ll need an account so we can save it.</p>
        </div>
      </section>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 px-5 py-8 text-soft sm:px-8 lg:px-12">
          <p>OrbitResume</p>
          <a href="https://github.com/Anubhx/AI-Resume-Builder" className="link">
            Source code
          </a>
        </div>
      </footer>
    </main>
  );
}
