import { ProjectStatus, RateType } from '../constants/projectStatus';

/**
 * Represents a single trade requirement within a project.
 */
export interface ITradeRequirement {
  id: string;
  trade: string;
  headcount: number;
  minRate: number;
  rateType: RateType;
}

/**
 * Represents a construction project.
 */
export interface IProject {
  id: string;
  title: string;
  location: string;
  startDate: string; // ISO date string
  endDate: string;   // ISO date string
  budget: number;
  status: ProjectStatus;
  trades: ITradeRequirement[];
  progress: number;  // 0-100
  createdAt: string;
  updatedAt: string;
}

/**
 * Payload for creating a new project (Step 1 - basic info).
 */
export interface ICreateProjectPayload {
  title: string;
  location: string;
  startDate: string;
  endDate: string;
}

/**
 * Payload for adding trade requirements (Step 2).
 */
export interface IAddTradePayload {
  trade: string;
  headcount: number;
  minRate: number;
  rateType: RateType;
}

/**
 * Full create project request combining step 1 and step 2 data.
 */
export interface ICreateProjectRequest {
  title: string;
  location: string;
  startDate: string;
  endDate: string;
  trades: IAddTradePayload[];
}
