"use client";

import type {
  Education,
  Experience,
  Project,
  ResumeData,
} from "@/lib/types";

type Props = {
  data: ResumeData;
  setData: (updater: ResumeData | ((prev: ResumeData) => ResumeData)) => void;
};

const inputCls =
  "w-full px-3 py-2 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500";

const labelCls =
  "block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1";

const sectionCls =
  "bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-4 sm:p-5";

const sectionTitleCls = "text-sm font-semibold mb-3 flex items-center justify-between";

const addBtnCls =
  "text-xs px-2.5 py-1 rounded-md bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900";

const removeBtnCls =
  "text-xs text-rose-600 dark:text-rose-400 hover:underline";

function uid(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export default function ResumeForm({ data, setData }: Props) {
  function update<K extends keyof ResumeData>(key: K, value: ResumeData[K]) {
    setData((prev) => ({ ...prev, [key]: value }));
  }

  // -------- Education --------
  function addEducation() {
    update("education", [
      ...data.education,
      { id: uid("edu"), degree: "", school: "", year: "" },
    ]);
  }
  function updateEducation(id: string, patch: Partial<Education>) {
    update(
      "education",
      data.education.map((e) => (e.id === id ? { ...e, ...patch } : e))
    );
  }
  function removeEducation(id: string) {
    update(
      "education",
      data.education.filter((e) => e.id !== id)
    );
  }

  // -------- Experience --------
  function addExperience() {
    update("experience", [
      ...data.experience,
      {
        id: uid("exp"),
        company: "",
        role: "",
        duration: "",
        description: "",
      },
    ]);
  }
  function updateExperience(id: string, patch: Partial<Experience>) {
    update(
      "experience",
      data.experience.map((e) => (e.id === id ? { ...e, ...patch } : e))
    );
  }
  function removeExperience(id: string) {
    update(
      "experience",
      data.experience.filter((e) => e.id !== id)
    );
  }

  // -------- Projects --------
  function addProject() {
    update("projects", [
      ...data.projects,
      { id: uid("proj"), name: "", description: "", link: "" },
    ]);
  }
  function updateProject(id: string, patch: Partial<Project>) {
    update(
      "projects",
      data.projects.map((p) => (p.id === id ? { ...p, ...patch } : p))
    );
  }
  function removeProject(id: string) {
    update(
      "projects",
      data.projects.filter((p) => p.id !== id)
    );
  }

  // -------- Skills (comma-separated input <-> string[]) --------
  function onSkillsChange(value: string) {
    update(
      "skills",
      value
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s.length > 0)
    );
  }

  // -------- AI improve summary (mock) --------
  function improveSummary() {
    const s = data.summary.trim();
    if (!s) return;
    const improved =
      s.replace(/\bI\b/g, "I am a professional who") +
      (s.endsWith(".") ? "" : ".") +
      " Proven track record of delivering measurable impact.";
    update("summary", improved);
  }

  return (
    <div className="space-y-4">
      {/* Personal Information */}
      <section className={sectionCls}>
        <h2 className={sectionTitleCls}>Personal Information</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className={labelCls}>Full Name</label>
            <input
              className={inputCls}
              value={data.fullName}
              onChange={(e) => update("fullName", e.target.value)}
              placeholder="Jane Doe"
            />
          </div>
          <div>
            <label className={labelCls}>Email</label>
            <input
              type="email"
              className={inputCls}
              value={data.email}
              onChange={(e) => update("email", e.target.value)}
              placeholder="jane@example.com"
            />
          </div>
          <div>
            <label className={labelCls}>Phone</label>
            <input
              className={inputCls}
              value={data.phone}
              onChange={(e) => update("phone", e.target.value)}
              placeholder="+1 555-123-4567"
            />
          </div>
          <div>
            <label className={labelCls}>Address</label>
            <input
              className={inputCls}
              value={data.address}
              onChange={(e) => update("address", e.target.value)}
              placeholder="City, Country"
            />
          </div>
        </div>
      </section>

      {/* Summary */}
      <section className={sectionCls}>
        <h2 className={sectionTitleCls}>
          Professional Summary
          <button
            type="button"
            onClick={improveSummary}
            className="text-xs px-2.5 py-1 rounded-md bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900"
            title="Mock AI rewrite"
          >
            Improve with AI
          </button>
        </h2>
        <textarea
          className={`${inputCls} min-h-[100px] resize-y`}
          value={data.summary}
          onChange={(e) => update("summary", e.target.value)}
          placeholder="A short paragraph about who you are and what you do best."
        />
      </section>

      {/* Education */}
      <section className={sectionCls}>
        <h2 className={sectionTitleCls}>
          Education
          <button type="button" onClick={addEducation} className={addBtnCls}>
            + Add
          </button>
        </h2>
        <div className="space-y-3">
          {data.education.length === 0 && (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              No entries yet.
            </p>
          )}
          {data.education.map((e) => (
            <div
              key={e.id}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 rounded-md border border-slate-200 dark:border-slate-800"
            >
              <div className="sm:col-span-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => removeEducation(e.id)}
                  className={removeBtnCls}
                >
                  Remove
                </button>
              </div>
              <div>
                <label className={labelCls}>Degree</label>
                <input
                  className={inputCls}
                  value={e.degree}
                  onChange={(ev) =>
                    updateEducation(e.id, { degree: ev.target.value })
                  }
                  placeholder="B.S. Computer Science"
                />
              </div>
              <div>
                <label className={labelCls}>College / University</label>
                <input
                  className={inputCls}
                  value={e.school}
                  onChange={(ev) =>
                    updateEducation(e.id, { school: ev.target.value })
                  }
                  placeholder="UC Berkeley"
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Year</label>
                <input
                  className={inputCls}
                  value={e.year}
                  onChange={(ev) =>
                    updateEducation(e.id, { year: ev.target.value })
                  }
                  placeholder="2017 - 2021"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Work Experience */}
      <section className={sectionCls}>
        <h2 className={sectionTitleCls}>
          Work Experience
          <button type="button" onClick={addExperience} className={addBtnCls}>
            + Add
          </button>
        </h2>
        <div className="space-y-3">
          {data.experience.length === 0 && (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              No entries yet.
            </p>
          )}
          {data.experience.map((e) => (
            <div
              key={e.id}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 rounded-md border border-slate-200 dark:border-slate-800"
            >
              <div className="sm:col-span-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => removeExperience(e.id)}
                  className={removeBtnCls}
                >
                  Remove
                </button>
              </div>
              <div>
                <label className={labelCls}>Company Name</label>
                <input
                  className={inputCls}
                  value={e.company}
                  onChange={(ev) =>
                    updateExperience(e.id, { company: ev.target.value })
                  }
                  placeholder="Acme Corp"
                />
              </div>
              <div>
                <label className={labelCls}>Role</label>
                <input
                  className={inputCls}
                  value={e.role}
                  onChange={(ev) =>
                    updateExperience(e.id, { role: ev.target.value })
                  }
                  placeholder="Software Engineer"
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Duration</label>
                <input
                  className={inputCls}
                  value={e.duration}
                  onChange={(ev) =>
                    updateExperience(e.id, { duration: ev.target.value })
                  }
                  placeholder="Jan 2023 - Present"
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Description</label>
                <textarea
                  className={`${inputCls} min-h-[80px] resize-y`}
                  value={e.description}
                  onChange={(ev) =>
                    updateExperience(e.id, { description: ev.target.value })
                  }
                  placeholder="What you built, owned, and shipped."
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className={sectionCls}>
        <h2 className={sectionTitleCls}>Skills</h2>
        <label className={labelCls}>Comma-separated</label>
        <input
          className={inputCls}
          value={data.skills.join(", ")}
          onChange={(e) => onSkillsChange(e.target.value)}
          placeholder="React, Node.js, TypeScript, PostgreSQL"
        />
        {data.skills.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {data.skills.map((s) => (
              <span
                key={s}
                className="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              >
                {s}
              </span>
            ))}
          </div>
        )}
      </section>

      {/* Projects */}
      <section className={sectionCls}>
        <h2 className={sectionTitleCls}>
          Projects <span className="text-slate-400 font-normal">(optional)</span>
          <button type="button" onClick={addProject} className={addBtnCls}>
            + Add
          </button>
        </h2>
        <div className="space-y-3">
          {data.projects.length === 0 && (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              No entries yet.
            </p>
          )}
          {data.projects.map((p) => (
            <div
              key={p.id}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 rounded-md border border-slate-200 dark:border-slate-800"
            >
              <div className="sm:col-span-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => removeProject(p.id)}
                  className={removeBtnCls}
                >
                  Remove
                </button>
              </div>
              <div>
                <label className={labelCls}>Project Name</label>
                <input
                  className={inputCls}
                  value={p.name}
                  onChange={(ev) =>
                    updateProject(p.id, { name: ev.target.value })
                  }
                  placeholder="OpenResume"
                />
              </div>
              <div>
                <label className={labelCls}>Link</label>
                <input
                  className={inputCls}
                  value={p.link}
                  onChange={(ev) =>
                    updateProject(p.id, { link: ev.target.value })
                  }
                  placeholder="github.com/you/project"
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Description</label>
                <textarea
                  className={`${inputCls} min-h-[70px] resize-y`}
                  value={p.description}
                  onChange={(ev) =>
                    updateProject(p.id, { description: ev.target.value })
                  }
                  placeholder="What it does and why it matters."
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
