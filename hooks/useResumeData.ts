"use client";

import { useEffect, useRef, useState } from "react";
import type { ResumeData, TemplateId } from "@/lib/types";
import { emptyResume } from "@/lib/sampleData";

const DATA_KEY = "resume-generator:data";
const TEMPLATE_KEY = "resume-generator:template";

export function useResumeData() {
  const [data, setData] = useState<ResumeData>(emptyResume);
  const [template, setTemplate] = useState<TemplateId>("simple");
  const [ready, setReady] = useState(false);
  const hydrated = useRef(false);

  useEffect(() => {
    try {
      const savedData = localStorage.getItem(DATA_KEY);
      const savedTemplate = localStorage.getItem(TEMPLATE_KEY) as TemplateId | null;
      if (savedData) setData(JSON.parse(savedData));
      if (savedTemplate === "simple" || savedTemplate === "modern") {
        setTemplate(savedTemplate);
      }
    } catch {
      /* ignore */
    }
    hydrated.current = true;
    setReady(true);
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    try {
      localStorage.setItem(DATA_KEY, JSON.stringify(data));
    } catch {
      /* ignore */
    }
  }, [data]);

  useEffect(() => {
    if (!hydrated.current) return;
    try {
      localStorage.setItem(TEMPLATE_KEY, template);
    } catch {
      /* ignore */
    }
  }, [template]);

  return { data, setData, template, setTemplate, ready };
}
