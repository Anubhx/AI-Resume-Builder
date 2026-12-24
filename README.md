# ✦ OrbitResume — AI-Powered Resume Builder

> Build ATS-optimized resumes in seconds using Gemini AI

🔗 **Live Demo:** [orbitresume.vercel.app](https://orbitresume.vercel.app)

<p align="center">
  <img src="docs/media/orbit-tour.gif" alt="OrbitResume tour: the landing page, the three ways to start, typing rough notes and the finished resume" width="100%" />
</p>

<table width="100%">
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="docs/media/bento/write-from-notes.gif" alt="Typing rough work notes and getting a finished one-page resume" width="100%" />
      <br /><strong>Write from notes</strong><br />Type what you did. Your notes show up on a page as you go.
    </td>
    <td width="50%" align="center" valign="top">
      <img src="docs/media/bento/improve-a-pdf.gif" alt="Dropping an old resume PDF and getting a rewritten resume" width="100%" />
      <br /><strong>Improve an old PDF</strong><br />Drop the file in and get cleaner wording back.
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="docs/media/bento/match-a-job.gif" alt="Pasting a job posting and getting a resume matched to it" width="100%" />
      <br /><strong>Match a job</strong><br />Paste a posting. The most relevant work moves up.
    </td>
    <td width="50%" align="center" valign="top">
      <img src="docs/media/bento/saved-resumes.gif" alt="Opening a saved resume from the list and exporting it as a PDF" width="100%" />
      <br /><strong>Keep every version</strong><br />Open any saved resume and export it as a PDF.
    </td>
  </tr>
</table>

<p align="center"><sub>Recorded with a made-up person and sample AI replies, not live Gemini output.</sub></p>

---

## Launch video

[![OrbitResume launch video. Opens the portfolio page with the player.](docs/brag.jpg)](https://anubhx.runs-on.dev/#/works/orbitresume)

Watch it on [my portfolio](https://anubhx.runs-on.dev/#/works/orbitresume) or download [docs/brag.mp4](docs/brag.mp4). About 20 seconds, with sound.

## What It Does

OrbitResume is a full-stack AI-powered resume builder that helps job seekers create professional, ATS-optimized resumes in seconds.

**3 core AI features:**
- **Generate** — Fill a simple form and Gemini AI writes your entire resume
- **Improve** — Upload your old PDF resume and AI rewrites it with stronger language
- **Tailor** — Paste a job description and AI tailors your resume with the right keywords to pass ATS systems

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| AI | Google Gemini 3.6 Flash API |
| Auth | Clerk (Google + Email) |
| Database | Neon DB (PostgreSQL) |
| ORM | Prisma v7 |
| PDF Export | jsPDF (real text, ATS-readable) |
| Styling | Tailwind CSS |
| Hosting | Vercel |

---

## Key Features

- 🔐 Authentication with Clerk (Google OAuth + Email)
- 🤖 AI resume generation, improvement, and job tailoring
- 📄 ATS-readable PDF export (real text, not image)
- 💾 Auto-save all resumes to your account
- 📋 Resume dashboard with history
- 🗑️ Delete resumes you no longer need
- 📱 Fully responsive design

---

## Prompt Engineering

The core of this project is the prompt engineering system in `/prompts/`:

- `generateResume.ts` — Structured prompt that produces consistent, professional plain-text resumes with action verbs and ATS-friendly formatting, using only the facts the user gives
- `improveResume.ts` — Prompt that rewrites existing resumes with stronger language while preserving all original facts
- `tailorResume.ts` — Prompt that extracts keywords from job descriptions and naturally incorporates them into the resume for ATS optimization

Each prompt is treated as an engineering artifact — separated from business logic, versioned, and structured for consistent output.

---

## Getting Started

```bash
# Clone the repo
git clone https://github.com/Anubhx/AI-Resume-Builder.git
cd AI-Resume-Builder/ai-resume-builder

# Install dependencies
npm install

# Add environment variables
cp .env.example .env.local
# Fill in your keys (see below)

# Generate Prisma client
npx prisma generate

# Run locally
npm run dev
```

### Environment Variables

```env
GEMINI_API_KEY=your_gemini_api_key
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
DATABASE_URL=your_neon_postgresql_connection_string
```

---

## Project Structure

```
ai-resume-builder/
├── app/
│   ├── page.tsx              ← Landing page
│   ├── (app)/                ← Signed-in screens
│   │   ├── builder/          ← Write from notes
│   │   ├── improve/          ← Improve an old PDF
│   │   ├── tailor/           ← Match to a job posting
│   │   ├── result/           ← Preview and export
│   │   └── dashboard/        ← Saved resumes
│   └── api/                  ← AI, PDF and saved-resume endpoints
├── prompts/                  ← Prompt engineering files
├── components/               ← UI components
└── lib/                      ← Sign-in guard, input limits, resume parser, clients
```

---

## Built By

**Anubhav** — Prompt Engineer & Developer  
[LinkedIn](https://www.linkedin.com/in/anubhax/?skipRedirect=true) · [GitHub](https://github.com/Anubhx)