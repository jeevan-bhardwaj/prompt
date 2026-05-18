# Resume Generator

A professional resume builder with live preview, two templates, dark mode, and PDF export. Built with Next.js 14 (App Router), React, Tailwind CSS, and jsPDF.

## Features

- Form-driven editing for personal info, summary, education, experience, skills, and projects
- Add/remove multiple entries dynamically for education, experience, and projects
- Live, full-page preview that updates as you type
- Two switchable templates: **Simple Professional** and **Modern**
- Download as a properly sized A4 PDF that matches the on-screen preview
- Dark mode toggle (persisted)
- Auto-save to `localStorage` — your data stays after refresh
- "Load sample" button to pre-fill a sample resume
- Mock "Improve with AI" button on the summary field
- Fully responsive (mobile + desktop)

## File / Folder Structure

```
resume-generator/
├── app/
│   ├── globals.css        # Tailwind base + small print helpers
│   ├── layout.tsx         # Root layout + dark-mode hydration script
│   └── page.tsx           # Main page (header + form + preview)
├── components/
│   ├── DarkModeToggle.tsx
│   ├── ResumeForm.tsx     # All inputs + dynamic add/remove
│   ├── ResumePreview.tsx  # A4-sized preview container
│   └── templates/
│       ├── ModernTemplate.tsx
│       └── SimpleTemplate.tsx
├── hooks/
│   └── useResumeData.ts   # State + localStorage persistence
├── lib/
│   ├── pdfExport.ts       # html2canvas + jsPDF
│   ├── sampleData.ts      # emptyResume + sampleResume
│   └── types.ts
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

## Installation

```bash
cd resume-generator
npm install
npm run dev
```

Then open <http://localhost:3000>.

## Production Build

```bash
npm run build
npm run start
```

## Dependencies

**Runtime**

- `next` 14.2 – React framework
- `react`, `react-dom` 18
- `jspdf` 2.5 – PDF generation
- `html2canvas` 1.4 – DOM → canvas for PDF rendering

**Dev**

- `typescript` 5
- `tailwindcss` 3, `postcss`, `autoprefixer`
- `@types/node`, `@types/react`, `@types/react-dom`

## How the PDF Export Works

The preview is rendered into a fixed-size A4 element (`794 × 1123 px`, the equivalent of A4 at 96 dpi). On download, `html2canvas` snapshots that element at 2× scale, and `jsPDF` writes the resulting image into an A4 PDF, splitting across multiple pages if the resume is taller than one page. This guarantees the PDF matches the preview exactly.

## Customization Tips

- **Add a new template** — create `components/templates/MyTemplate.tsx`, export a `({ data }: { data: ResumeData })` component, then add it to the `template === "..."` branch in `ResumePreview.tsx` and the `<select>` in `app/page.tsx`.
- **Swap the mock AI for a real one** — replace `improveSummary` in `ResumeForm.tsx` with a call to your Anthropic/OpenAI endpoint.
- **Change fonts** — update `tailwind.config.ts` and the inline `fontFamily` in each template.

## Notes

- All resume data is stored locally in the user's browser. Nothing is sent to a server.
- Templates use inline styles instead of Tailwind classes so they render identically inside `html2canvas` (which can occasionally miss Tailwind's compiled utilities under aggressive purging).
