# ✦ OrbitResume — AI-Powered Resume Builder

> Build ATS-optimized resumes in seconds using Gemini AI

🔗 **Live Demo:** [orbitresume.vercel.app](https://orbitresume.vercel.app)

---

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
| AI | Google Gemini 1.5 Pro API |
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

- `generateResume.ts` — Structured prompt that produces consistent, professional plain-text resumes with action verbs, quantified achievements, and ATS-friendly formatting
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
│   ├── builder/page.tsx      ← Resume form
│   ├── result/page.tsx       ← Preview & export
│   ├── dashboard/page.tsx    ← Saved resumes
│   └── api/
│       ├── generate/         ← AI generation endpoint
│       ├── improve/          ← AI improvement endpoint
│       ├── tailor/           ← AI tailoring endpoint
│       └── resumes/          ← Save, list, delete resumes
├── prompts/                  ← Prompt engineering files
│   ├── generateResume.ts
│   ├── improveResume.ts
│   └── tailorResume.ts
├── components/               ← UI components
└── lib/                      ← Prisma + Gemini clients
```

---

## Built By

**Anubhav** — Prompt Engineer & Developer  
[LinkedIn](https://www.linkedin.com/in/anubhax/?skipRedirect=true) · [GitHub](https://github.com/Anubhx)