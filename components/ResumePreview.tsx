"use client";

import type { ResumeData, TemplateId } from "@/lib/types";
import SimpleTemplate from "./templates/SimpleTemplate";
import ModernTemplate from "./templates/ModernTemplate";

type Props = {
  data: ResumeData;
  template: TemplateId;
};

export default function ResumePreview({ data, template }: Props) {
  return (
    <div className="bg-slate-200 dark:bg-slate-800 rounded-lg p-3 sm:p-4 overflow-auto max-h-[calc(100vh-7rem)]">
      <div
        id="resume-preview-page"
        className="resume-page bg-white text-slate-900 mx-auto shadow-xl"
        style={{
          width: "794px",
          minHeight: "1123px",
          padding: "48px",
          boxSizing: "border-box",
          transformOrigin: "top center",
        }}
      >
        {template === "simple" ? (
          <SimpleTemplate data={data} />
        ) : (
          <ModernTemplate data={data} />
        )}
      </div>
    </div>
  );
}
