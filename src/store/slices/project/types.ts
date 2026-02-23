import { IProject, ICreateProjectRequest } from '../../../interfaces';
import { ProjectStatus } from '../../../constants';

/**
 * State shape for the project slice.
 */
export interface ProjectState {
  projects: IProject[];
  selectedProjectId: string | null;
  activeFilter: ProjectStatus | 'ALL';
  isLoading: boolean;
  error: string | null;
  monthlyTarget: number;
}

/**
 * Action payload types for project saga actions.
 */
export interface FetchProjectsPayload {}

export interface CreateProjectPayload {
  request: ICreateProjectRequest;
}

export interface UpdateProjectStatusPayload {
  projectId: string;
  status: ProjectStatus;
}

export interface DeleteProjectPayload {
  projectId: string;
}
