# ✦ OrbitResume — AI-Powered Resume Builder

> Generate, improve, and tailor professional resumes in seconds using Gemini AI. Export as a clean, ATS-optimized PDF.

![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.x-38bdf8?style=flat-square&logo=tailwind-css)
![Gemini AI](https://img.shields.io/badge/Gemini-AI-orange?style=flat-square&logo=google)
![Vercel](https://img.shields.io/badge/Deployed-Vercel-black?style=flat-square&logo=vercel)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [How It Works](#how-it-works)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [API Routes](#api-routes)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)

---

## Overview

OrbitResume is a full-stack web application that uses Google's Gemini AI to help job seekers create professional, ATS-optimized resumes. Users can build a resume from scratch using a form, upload and improve an existing PDF resume, or tailor their resume to a specific job description — all in one place.

---

## Features

### 1. 📝 Build from Scratch
Fill a simple form with your name, experience, education, and skills. Gemini generates a complete, professionally written resume with strong action verbs, quantified achievements, and clean HTML formatting — ready to download as PDF.

### 2. 📄 Improve Existing Resume
Upload your old resume as a PDF. The app extracts the text, sends it to Gemini, and returns a fully rewritten and improved version with better language, stronger bullet points, and proper formatting.

### 3. 🎯 Tailor to a Job Description
Paste any job posting. Gemini rewrites your existing resume to match the role's requirements, naturally incorporates keywords for ATS optimization, and reorders experience to highlight what's most relevant.

### 4. ⬇ Export as PDF
Preview your resume in the browser and download it as a clean, letter-sized PDF with one click using `html2pdf.js`.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| AI Model | Google Gemini 1.5 Flash |
| PDF Parsing | unpdf |
| PDF Export | html2pdf.js |
| File Upload UI | react-dropzone |
| Deployment | Vercel |
| Node Version | v20.x (LTS) |

---

## Project Structure

```
ai-resume-builder/
├── app/
│   ├── page.tsx                  # Landing page
│   ├── builder/
│   │   └── page.tsx              # Resume form page (Feature 1)
│   ├── improve/
│   │   └── page.tsx              # PDF upload page (Feature 2)
│   ├── tailor/
│   │   └── page.tsx              # Job description page (Feature 3)
│   ├── result/
│   │   └── page.tsx              # Resume preview + PDF export (Feature 4)
│   └── api/
│       ├── generate/
│       │   └── route.ts          # API: form → Gemini → HTML resume
│       ├── improve/
│       │   └── route.ts          # API: extracted text → Gemini → improved HTML
│       ├── tailor/
│       │   └── route.ts          # API: resume + job desc → Gemini → tailored HTML
│       └── parse-pdf/
│           └── route.ts          # API: PDF file → extracted text
├── components/
│   ├── ResumeForm.tsx            # Controlled form with all resume fields
│   ├── UploadResume.tsx          # Drag-and-drop PDF uploader
│   └── JobDescInput.tsx          # Job description textarea + submit
├── prompts/
│   ├── generateResume.ts         # Gemini prompt for Feature 1
│   ├── improveResume.ts          # Gemini prompt for Feature 2
│   └── tailorResume.ts           # Gemini prompt for Feature 3
├── lib/
│   └── geminiClient.ts           # Gemini API client initialization
├── .env.local                    # Environment variables (not committed)
├── .gitignore
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## How It Works

### Architecture Overview

```
User Browser
     │
     ▼
Next.js Frontend (App Router)
     │
     ├── /builder → ResumeForm.tsx
     │       │
     │       └── POST /api/generate
     │               │
     │               ├── generateResumePrompt() ← /prompts/generateResume.ts
     │               └── geminiModel.generateContent() ← /lib/geminiClient.ts
     │
     ├── /improve → UploadResume.tsx
     │       │
     │       ├── POST /api/parse-pdf   (unpdf extracts text from PDF)
     │       └── POST /api/improve
     │               │
     │               └── improveResumePrompt() ← /prompts/improveResume.ts
     │
     ├── /tailor → JobDescInput.tsx
     │       │
     │       └── POST /api/tailor
     │               │
     │               └── tailorResumePrompt() ← /prompts/tailorResume.ts
     │
     └── /result → ResultPage.tsx
             │
             ├── Reads resumeHTML from localStorage
             ├── Renders HTML with dangerouslySetInnerHTML
             └── Exports PDF via html2pdf.js (client-side)
```

### Data Flow

1. **User inputs data** via form, file upload, or text paste
2. **Frontend sends request** to the appropriate Next.js API route
3. **API route builds a prompt** using the function from `/prompts/`
4. **Gemini returns HTML** — a complete, inline-styled resume div
5. **HTML is stored** in `localStorage` as `resumeHTML`
6. **User is redirected** to `/result` where the HTML is rendered and can be exported

### Why localStorage?
The resume HTML is stored in the browser's `localStorage` so it persists across page navigations without needing a database or user authentication. This keeps the app stateless, fast, and free to run.

### Why Inline-Styled HTML?
Gemini returns the resume as a self-contained HTML block with inline styles. This approach works perfectly with `html2pdf.js` for PDF export since it doesn't rely on external stylesheets, and it renders correctly inside a white `div` on the result page.

---

## Getting Started

### Prerequisites

- Node.js v20 (LTS) — **required**, v21+ may cause issues
- A free Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/ai-resume-builder.git
cd ai-resume-builder

# 2. Install dependencies
npm install

# 3. Create your environment file
cp .env.example .env.local
# Then add your Gemini API key to .env.local

# 4. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Node Version Management

If you have the wrong Node version, use nvm:

```bash
nvm install 20
nvm use 20
node --version  # should show v20.x.x
```

---

## Environment Variables

Create a `.env.local` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

Get your free API key at [https://aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey).

> **Never commit `.env.local` to Git.** It is already included in `.gitignore` by default with Next.js.

---

## API Routes

### `POST /api/generate`
Generates a full resume from form data.

**Request body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1 (555) 000-0000",
  "location": "San Francisco, CA",
  "summary": "Optional professional summary...",
  "experience": "Software Engineer at Google (2021–2024)...",
  "education": "B.S. Computer Science, MIT, 2020",
  "skills": "JavaScript, React, Node.js, Python"
}
```

**Response:**
```json
{
  "resumeHTML": "<div style=\"...\">...</div>"
}
```

---

### `POST /api/parse-pdf`
Extracts raw text from an uploaded PDF file.

**Request:** `multipart/form-data` with a `file` field containing the PDF.

**Response:**
```json
{
  "text": "Extracted resume text content..."
}
```

---

### `POST /api/improve`
Rewrites and improves extracted resume text.

**Request body:**
```json
{
  "resumeText": "Raw text extracted from PDF..."
}
```

**Response:**
```json
{
  "resumeHTML": "<div style=\"...\">...</div>"
}
```

---

### `POST /api/tailor`
Tailors an existing resume HTML to a specific job description.

**Request body:**
```json
{
  "resumeHTML": "<div style=\"...\">existing resume HTML...</div>",
  "jobDescription": "We are looking for a Senior Software Engineer..."
}
```

**Response:**
```json
{
  "resumeHTML": "<div style=\"...\">tailored resume HTML...</div>"
}
```

---

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub:
```bash
git init
git add .
git commit -m "initial commit"
git remote add origin https://github.com/yourusername/ai-resume-builder.git
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com) and click **Add New Project**

3. Import your GitHub repository

4. Add your environment variable:
   - Go to **Project Settings → Environment Variables**
   - Add `GEMINI_API_KEY` with your key value

5. Click **Deploy**

Your app will be live at `https://your-project-name.vercel.app`

---

## Troubleshooting

### `npm run dev` shows nothing / hangs
Your Node.js version is likely too new. Run:
```bash
nvm install 20 && nvm use 20
rm -rf node_modules && npm install && npm run dev
```

### `DOMMatrix is not defined` error
This happens with `pdf-parse` in the Next.js runtime. This project uses `unpdf` instead. Make sure you have:
```bash
npm uninstall pdf-parse
npm install unpdf
```

### `Export default doesn't exist` for pdf-parse
Same as above — switch to `unpdf`. See the parse-pdf route in this project for the correct implementation.

### `Missing GEMINI_API_KEY` on startup
Make sure `.env.local` exists in the project root (not inside `/app`) and contains:
```
GEMINI_API_KEY=AIzaSy...
```
Restart the dev server after adding it.

### PDF upload says "Could not extract text"
Your PDF is likely a scanned image (not a text-based PDF). `unpdf` can only extract text from PDFs that contain selectable text. Try copying text from the PDF in your PDF viewer — if you can't select any text, it's a scanned image and cannot be parsed.

### Gemini returns markdown fences around HTML
The API routes already strip these automatically with:
```ts
.replace(/```html/gi, "").replace(/```/g, "").trim()
```
If you're still seeing raw markdown, check that this cleanup is present in your route.

---

## License

MIT — free to use, modify, and deploy.

---

## Author

Built by **Anubhav** — an AI Resume Builder powered by Next.js + Gemini AI.