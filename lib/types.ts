export type Education = {
  id: string;
  degree: string;
  school: string;
  year: string;
};

export type Experience = {
  id: string;
  company: string;
  role: string;
  duration: string;
  description: string;
};

export type Project = {
  id: string;
  name: string;
  description: string;
  link: string;
};

export type ResumeData = {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  summary: string;
  education: Education[];
  experience: Experience[];
  skills: string[];
  projects: Project[];
};

export type TemplateId = "simple" | "modern";
