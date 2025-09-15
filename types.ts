
export interface Contact {
  phone: string;
  email: string;
  linkedin: string;
  linkedinUrl: string;
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  period: string;
  achievement: string;
}

export interface SkillSet {
  technical: string[];
  languages: string[];
  soft: string[];
}

export interface Experience {
  company: string;
  role: string;
  location: string;
  period: string;
  details: string[];
}

export interface Project {
  title: string;
  description: string[];
  techStack?: string;
}

export interface Certification {
  name: string;
}

export interface Activity {
  organization: string;
  role: string;
  location: string;
  details: string[];
}

export interface ResumeData {
  name: string;
  objective: string;
  contact: Contact;
  education: Education[];
  skills: SkillSet;
  experience: Experience[];
  projects: Project[];
  certifications: Certification[];
  activities: Activity[];
  interests: string[];
}
