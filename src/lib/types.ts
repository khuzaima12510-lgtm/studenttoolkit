export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  summary: string;
  photoUrl?: string;
}

export interface EducationInfo {
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  cgpa: string;
  location: string;
}

export interface ExperienceInfo {
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  location: string;
  description: string;
}

export interface ProjectInfo {
  title: string;
  description: string;
  link?: string;
}

export interface ResumeData {
  personal: PersonalInfo;
  education: EducationInfo[];
  experience: ExperienceInfo[];
  projects: ProjectInfo[];
  skills: string[];
  languages: string[];
  templateId: string;
}

export interface Course {
  id: string;
  name: string;
  creditHours: number;
  score: number; // raw percentage score or selected grade band GPA
  grade: string;
}

export interface Semester {
  id: string;
  name: string;
  courses: Course[];
}
