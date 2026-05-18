import type { ResumeData } from "./types";

export const emptyResume: ResumeData = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  summary: "",
  education: [],
  experience: [],
  skills: [],
  projects: [],
};

export const sampleResume: ResumeData = {
  fullName: "Jane Doe",
  email: "jane.doe@example.com",
  phone: "+1 (555) 123-4567",
  address: "San Francisco, CA",
  summary:
    "Full-stack engineer with 6+ years building scalable web applications. Specialized in React, Node.js, and cloud infrastructure. Strong product instincts and a habit of shipping high-impact features quickly.",
  education: [
    {
      id: "edu-1",
      degree: "B.S. Computer Science",
      school: "University of California, Berkeley",
      year: "2017 - 2021",
    },
  ],
  experience: [
    {
      id: "exp-1",
      company: "Acme Corp",
      role: "Senior Software Engineer",
      duration: "Jan 2023 - Present",
      description:
        "Led the migration to Next.js App Router, cutting page load times by 40%. Mentor 3 junior engineers and own the design system.",
    },
    {
      id: "exp-2",
      company: "Startup Inc",
      role: "Software Engineer",
      duration: "Aug 2021 - Dec 2022",
      description:
        "Built the core billing system handling $2M+/month in transactions. Owned end-to-end feature delivery across web and backend.",
    },
  ],
  skills: [
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "AWS",
    "Docker",
    "GraphQL",
  ],
  projects: [
    {
      id: "proj-1",
      name: "OpenResume",
      description: "Open-source resume builder used by 5,000+ developers.",
      link: "github.com/jane/openresume",
    },
  ],
};
