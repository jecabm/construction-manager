import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { IProject } from '../../../interfaces';
import { ProjectStatus } from '../../../constants';
import { ProjectState } from './types';

const initialState: ProjectState = {
  projects: [],
  selectedProjectId: null,
  activeFilter: 'ALL',
  isLoading: false,
  error: null,
  monthlyTarget: 5,
};

const projectSlice = createSlice({
  name: 'project',
  initialState,
  reducers: {
    // --- Trigger actions (handled by sagas) ---
    fetchProjectsRequest(state) {
      state.isLoading = true;
      state.error = null;
    },
    createProjectRequest(state, _action: PayloadAction<{ request: any }>) {
      state.isLoading = true;
      state.error = null;
    },
    deleteProjectRequest(state, _action: PayloadAction<{ projectId: string }>) {
      state.isLoading = true;
      state.error = null;
    },
    updateProjectStatusRequest(
      state,
      _action: PayloadAction<{ projectId: string; status: ProjectStatus }>
    ) {
      state.isLoading = true;
      state.error = null;
    },

    // --- Success actions ---
    fetchProjectsSuccess(state, action: PayloadAction<IProject[]>) {
      state.projects = action.payload;
      state.isLoading = false;
      state.error = null;
    },
    createProjectSuccess(state, action: PayloadAction<IProject>) {
      state.projects.unshift(action.payload);
      state.isLoading = false;
      state.error = null;
    },
    deleteProjectSuccess(state, action: PayloadAction<string>) {
      state.projects = state.projects.filter((p) => p.id !== action.payload);
      state.isLoading = false;
    },
    updateProjectStatusSuccess(
      state,
      action: PayloadAction<{ projectId: string; status: ProjectStatus }>
    ) {
      const project = state.projects.find((p) => p.id === action.payload.projectId);
      if (project) {
        project.status = action.payload.status;
      }
      state.isLoading = false;
    },

    // --- Failure ---
    projectFailure(state, action: PayloadAction<string>) {
      state.isLoading = false;
      state.error = action.payload;
    },

    // --- UI-only reducers ---
    setActiveFilter(state, action: PayloadAction<ProjectStatus | 'ALL'>) {
      state.activeFilter = action.payload;
    },
    selectProject(state, action: PayloadAction<string | null>) {
      state.selectedProjectId = action.payload;
    },
  },
});

export const projectActions = projectSlice.actions;
export default projectSlice.reducer;
