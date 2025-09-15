export enum JobSource {
  LINKEDIN = 'LinkedIn',
  NEWSPAPER = 'Local Newspaper',
  PORTAL = 'Online Job Portal',
}

export enum JobType {
  FULL_TIME = 'Full-time',
  PART_TIME = 'Part-time',
  FREELANCE = 'Freelance',
}

export enum Availability {
  MORNING = 'Morning',
  EVENING = 'Evening',
  FLEXIBLE = 'Flexible',
}

export enum ExperienceLevel {
  ENTRY = 'Entry-Level',
  MID = 'Mid-Level',
  SENIOR = 'Senior',
  EXPERT = 'Expert',
}

export interface CandidateProfile {
  skills: string;
  location: string;
  availability: Availability;
  education: string;
  experienceLevel: ExperienceLevel;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  jobType: JobType;
  source: JobSource;
  description: string;
  requirements: string[];
  contactInfo: string;
}