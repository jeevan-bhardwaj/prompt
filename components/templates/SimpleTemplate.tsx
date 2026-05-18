import type { ResumeData } from "@/lib/types";

type Props = { data: ResumeData };

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2
      style={{
        fontSize: "13px",
        fontWeight: 700,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: "#0f172a",
        borderBottom: "1px solid #cbd5e1",
        paddingBottom: "4px",
        marginBottom: "10px",
        marginTop: "20px",
      }}
    >
      {children}
    </h2>
  );
}

export default function SimpleTemplate({ data }: Props) {
  const contactParts = [data.email, data.phone, data.address].filter(Boolean);

  return (
    <div style={{ fontFamily: "Georgia, 'Times New Roman', serif", color: "#0f172a", lineHeight: 1.5 }}>
      {/* Header */}
      <header style={{ textAlign: "center", marginBottom: "8px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: 700, margin: 0, letterSpacing: "0.02em" }}>
          {data.fullName || "Your Name"}
        </h1>
        {contactParts.length > 0 && (
          <p style={{ fontSize: "12px", color: "#475569", margin: "6px 0 0" }}>
            {contactParts.join("  •  ")}
          </p>
        )}
      </header>

      {data.summary && (
        <>
          <SectionTitle>Summary</SectionTitle>
          <p style={{ fontSize: "13px", margin: 0, textAlign: "justify" }}>{data.summary}</p>
        </>
      )}

      {data.experience.length > 0 && (
        <>
          <SectionTitle>Experience</SectionTitle>
          {data.experience.map((e) => (
            <div key={e.id} style={{ marginBottom: "12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <strong style={{ fontSize: "13.5px" }}>
                  {e.role || "Role"}
                  {e.company ? ` — ${e.company}` : ""}
                </strong>
                <span style={{ fontSize: "12px", color: "#475569" }}>{e.duration}</span>
              </div>
              {e.description && (
                <p style={{ fontSize: "13px", margin: "4px 0 0", whiteSpace: "pre-wrap" }}>
                  {e.description}
                </p>
              )}
            </div>
          ))}
        </>
      )}

      {data.education.length > 0 && (
        <>
          <SectionTitle>Education</SectionTitle>
          {data.education.map((e) => (
            <div key={e.id} style={{ marginBottom: "8px", display: "flex", justifyContent: "space-between" }}>
              <div>
                <strong style={{ fontSize: "13.5px" }}>{e.degree || "Degree"}</strong>
                {e.school && <span style={{ fontSize: "13px" }}> — {e.school}</span>}
              </div>
              <span style={{ fontSize: "12px", color: "#475569" }}>{e.year}</span>
            </div>
          ))}
        </>
      )}

      {data.skills.length > 0 && (
        <>
          <SectionTitle>Skills</SectionTitle>
          <p style={{ fontSize: "13px", margin: 0 }}>{data.skills.join(", ")}</p>
        </>
      )}

      {data.projects.length > 0 && (
        <>
          <SectionTitle>Projects</SectionTitle>
          {data.projects.map((p) => (
            <div key={p.id} style={{ marginBottom: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <strong style={{ fontSize: "13.5px" }}>{p.name || "Project"}</strong>
                {p.link && <span style={{ fontSize: "12px", color: "#475569" }}>{p.link}</span>}
              </div>
              {p.description && (
                <p style={{ fontSize: "13px", margin: "4px 0 0" }}>{p.description}</p>
              )}
            </div>
          ))}
        </>
      )}
    </div>
  );
}
