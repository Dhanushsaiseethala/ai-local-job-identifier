import { Availability, ExperienceLevel, JobSource, JobType } from './types';

export const AVAILABILITY_OPTIONS: Availability[] = [
  Availability.MORNING,
  Availability.EVENING,
  Availability.FLEXIBLE,
];

export const EXPERIENCE_LEVELS: ExperienceLevel[] = [
  ExperienceLevel.ENTRY,
  ExperienceLevel.MID,
  ExperienceLevel.SENIOR,
  ExperienceLevel.EXPERT,
];

export const JOB_SOURCES: JobSource[] = [
    JobSource.LINKEDIN,
    JobSource.NEWSPAPER,
    JobSource.PORTAL
];

export const JOB_TYPES: JobType[] = [
    JobType.FULL_TIME,
    JobType.PART_TIME,
    JobType.FREELANCE
];