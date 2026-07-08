# BrainFuel — Assignment Solver

BrainFuel extracts questions from an assignment (PDF, image, or pasted text), solves each one with AI reasoning constrained to a typed educational block schema, and renders an exam-ready answer sheet you can export to Word, PDF, or JSON.

## How it works

1. **Ingest** — client-side PDF parsing (pdf.js); scanned/weak PDFs and images automatically fall back to Gemini Vision OCR.
2. **Extract** — deterministic question segmentation: boundaries, subparts, shared context, tables, original numbering.
3. **Solve** — each question is sent to Gemini 2.5 Pro with output locked to the block schema (formula, calculation, table, final answer, …). If AI is unavailable or a call fails, offline subject engines produce a structured fallback.
4. **Render** — React block components own every pixel. KaTeX for math, no free-form markdown from the model.

## Setup

```bash
npm install
```

Create `.env.local`:

```bash
AI_API_KEY=your_gemini_api_key   # GEMINI_API_KEY / GOOGLE_API_KEY also work
```

Without a key the app still runs — solving uses the offline template engines and OCR is disabled.

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Features

- 3D animated landing page (react-three-fiber) with smooth scrolling (Lenis) and motion typography (framer-motion)
- Per-question solve progress with AI/offline engine attribution
- Export to **.docx** (real Word document), print-to-PDF, and raw JSON
- Upload validation: PDF / image / text, 15 MB max

## Stack

Next.js 16 · React 19 · Tailwind 4 · Zustand · @google/genai · three / @react-three/fiber / drei · Lenis · KaTeX · docx

## Key directories

```
src/app/api/            extract-file (OCR) and solve-question (AI) routes
src/modules/            extraction, question segmentation, reasoning orchestrator
src/engines/            offline subject/answer-type fallback engines
src/components/blocks/  typed educational block renderers
src/components/three/   WebGL hero scene
```
