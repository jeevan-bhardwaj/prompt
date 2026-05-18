import type { ResumeData } from "@/lib/types";

type Props = { data: ResumeData };

const ACCENT = "#4f46e5";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2
      style={{
        fontSize: "12px",
        fontWeight: 700,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color: ACCENT,
        marginBottom: "10px",
        marginTop: "0",
      }}
    >
      {children}
    </h2>
  );
}

export default function ModernTemplate({ data }: Props) {
  return (
    <div
      style={{
        fontFamily: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
        color: "#0f172a",
        lineHeight: 1.5,
        display: "grid",
        gridTemplateColumns: "1fr 2fr",
        gap: "28px",
      }}
    >
      {/* Sidebar */}
      <aside style={{ backgroundColor: "#f1f5f9", padding: "20px", borderRadius: "8px" }}>
        <h1 style={{ fontSize: "22px", fontWeight: 800, margin: 0, lineHeight: 1.2 }}>
          {data.fullName || "Your Name"}
        </h1>

        <div style={{ marginTop: "16px", fontSize: "12px", color: "#334155" }}>
          <SectionTitle>Contact</SectionTitle>
          {data.email && <div style={{ marginBottom: "4px", wordBreak: "break-all" }}>{data.email}</div>}
          {data.phone && <div style={{ marginBottom: "4px" }}>{data.phone}</div>}
          {data.address && <div>{data.address}</div>}
        </div>

        {data.skills.length > 0 && (
          <div style={{ marginTop: "20px" }}>
            <SectionTitle>Skills</SectionTitle>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
              {data.skills.map((s) => (
                <span
                  key={s}
                  style={{
                    fontSize: "11px",
                    padding: "3px 8px",
                    backgroundColor: "#ffffff",
                    border: "1px solid #cbd5e1",
                    borderRadius: "9999px",
                    color: "#0f172a",
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {data.education.length > 0 && (
          <div style={{ marginTop: "20px" }}>
            <SectionTitle>Education</SectionTitle>
            {data.education.map((e) => (
              <div key={e.id} style={{ marginBottom: "10px", fontSize: "12px" }}>
                <div style={{ fontWeight: 700 }}>{e.degree || "Degree"}</div>
                {e.school && <div style={{ color: "#334155" }}>{e.school}</div>}
                {e.year && <div style={{ color: "#64748b", fontSize: "11px" }}>{e.year}</div>}
              </div>
            ))}
          </div>
        )}
      </aside>

      {/* Main */}
      <main>
        {data.summary && (
          <section style={{ marginBottom: "20px" }}>
            <SectionTitle>Profile</SectionTitle>
            <p style={{ fontSize: "13px", margin: 0, textAlign: "justify" }}>{data.summary}</p>
          </section>
        )}

        {data.experience.length > 0 && (
          <section style={{ marginBottom: "20px" }}>
            <SectionTitle>Experience</SectionTitle>
            {data.experience.map((e) => (
              <div key={e.id} style={{ marginBottom: "14px", paddingLeft: "12px", borderLeft: `2px solid ${ACCENT}` }}>
                <div style={{ fontSize: "14px", fontWeight: 700 }}>{e.role || "Role"}</div>
                <div style={{ fontSize: "12.5px", color: "#334155" }}>
                  {e.company}
                  {e.company && e.duration ? " · " : ""}
                  <span style={{ color: "#64748b" }}>{e.duration}</span>
                </div>
                {e.description && (
                  <p style={{ fontSize: "13px", margin: "6px 0 0", whiteSpace: "pre-wrap" }}>
                    {e.description}
                  </p>
                )}
              </div>
            ))}
          </section>
        )}

        {data.projects.length > 0 && (
          <section>
            <SectionTitle>Projects</SectionTitle>
            {data.projects.map((p) => (
              <div key={p.id} style={{ marginBottom: "12px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <div style={{ fontSize: "13.5px", fontWeight: 700 }}>{p.name || "Project"}</div>
                  {p.link && <span style={{ fontSize: "11.5px", color: "#64748b" }}>{p.link}</span>}
                </div>
                {p.description && (
                  <p style={{ fontSize: "13px", margin: "3px 0 0" }}>{p.description}</p>
                )}
              </div>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}
