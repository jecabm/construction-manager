/**
 * Project status enum and related helpers.
 */
export enum ProjectStatus {
  DRAFT = 'DRAFT',
  OPEN = 'OPEN',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
}

export const ProjectStatusLabels: Record<ProjectStatus, string> = {
  [ProjectStatus.DRAFT]: 'Draft',
  [ProjectStatus.OPEN]: 'Open',
  [ProjectStatus.IN_PROGRESS]: 'In Progress',
  [ProjectStatus.COMPLETED]: 'Completed',
};

export enum RateType {
  HOURLY = 'Hourly',
  DAILY = 'Daily',
  FIXED = 'Fixed',
}

export const TRADE_OPTIONS = [
  'Plumber',
  'Electrician',
  'Carpenter',
  'Painter',
  'Mason',
  'Welder',
  'HVAC Technician',
  'Roofer',
  'General Laborer',
] as const;

export type TradeName = (typeof TRADE_OPTIONS)[number];
