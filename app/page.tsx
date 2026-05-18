"use client";

import { useState } from "react";
import ResumeForm from "@/components/ResumeForm";
import ResumePreview from "@/components/ResumePreview";
import DarkModeToggle from "@/components/DarkModeToggle";
import { useResumeData } from "@/hooks/useResumeData";
import { sampleResume, emptyResume } from "@/lib/sampleData";
import { exportToPDF } from "@/lib/pdfExport";
import type { TemplateId } from "@/lib/types";

export default function Home() {
  const { data, setData, template, setTemplate, ready } = useResumeData();
  const [downloading, setDownloading] = useState(false);

  async function handleDownload() {
    setDownloading(true);
    try {
      const name = data.fullName.trim().replace(/\s+/g, "_") || "resume";
      await exportToPDF("resume-preview-page", `${name}.pdf`);
    } catch (err) {
      console.error(err);
      alert("Sorry, something went wrong generating the PDF.");
    } finally {
      setDownloading(false);
    }
  }

  if (!ready) return null;

  return (
    <main className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-950/90 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-base sm:text-lg font-semibold tracking-tight">
            Resume Generator
          </h1>
          <div className="flex flex-wrap items-center gap-2">
            <label className="text-xs text-slate-500 dark:text-slate-400 hidden sm:inline">
              Template
            </label>
            <select
              value={template}
              onChange={(e) => setTemplate(e.target.value as TemplateId)}
              className="px-3 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="simple">Simple Professional</option>
              <option value="modern">Modern</option>
            </select>
            <button
              onClick={() => setData(sampleResume)}
              className="px-3 py-1.5 text-sm rounded-md bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700"
            >
              Load sample
            </button>
            <button
              onClick={() => {
                if (confirm("Clear all fields?")) setData(emptyResume);
              }}
              className="px-3 py-1.5 text-sm rounded-md bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700"
            >
              Clear
            </button>
            <button
              onClick={handleDownload}
              disabled={downloading}
              className="px-3 py-1.5 text-sm rounded-md bg-indigo-600 hover:bg-indigo-700 text-white disabled:opacity-50"
            >
              {downloading ? "Generating…" : "Download PDF"}
            </button>
            <DarkModeToggle />
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ResumeForm data={data} setData={setData} />
        <div className="lg:sticky lg:top-[72px] h-fit">
          <div className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Live Preview
          </div>
          <ResumePreview data={data} template={template} />
        </div>
      </div>

      <footer className="max-w-7xl mx-auto px-4 py-8 text-xs text-slate-500 dark:text-slate-400">
        Your data is saved locally in your browser — it never leaves your device.
      </footer>
    </main>
  );
}
