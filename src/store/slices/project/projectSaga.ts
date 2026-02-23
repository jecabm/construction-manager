import { call, put, takeLatest } from 'redux-saga/effects';
import { PayloadAction } from '@reduxjs/toolkit';
import { projectActions } from './projectSlice';
import { projectService } from '../../../api/services/projectService';
import { IProject, ICreateProjectRequest } from '../../../interfaces';
import { ProjectStatus } from '../../../constants';

/**
 * Saga: Fetch all projects.
 */
function* fetchProjectsSaga() {
  try {
    const projects: IProject[] = yield call(projectService.getAll);
    yield put(projectActions.fetchProjectsSuccess(projects));
  } catch (error: any) {
    yield put(projectActions.projectFailure(error.message ?? 'Failed to fetch projects'));
  }
}

/**
 * Saga: Create a new project.
 */
function* createProjectSaga(action: PayloadAction<{ request: ICreateProjectRequest }>) {
  try {
    const newProject: IProject = yield call(projectService.create, action.payload.request);
    yield put(projectActions.createProjectSuccess(newProject));
  } catch (error: any) {
    yield put(projectActions.projectFailure(error.message ?? 'Failed to create project'));
  }
}

/**
 * Saga: Delete a project.
 */
function* deleteProjectSaga(action: PayloadAction<{ projectId: string }>) {
  try {
    yield call(projectService.remove, action.payload.projectId);
    yield put(projectActions.deleteProjectSuccess(action.payload.projectId));
  } catch (error: any) {
    yield put(projectActions.projectFailure(error.message ?? 'Failed to delete project'));
  }
}

/**
 * Saga: Update project status.
 */
function* updateProjectStatusSaga(
  action: PayloadAction<{ projectId: string; status: ProjectStatus }>
) {
  try {
    yield call(
      projectService.updateStatus,
      action.payload.projectId,
      action.payload.status
    );
    yield put(
      projectActions.updateProjectStatusSuccess({
        projectId: action.payload.projectId,
        status: action.payload.status,
      })
    );
  } catch (error: any) {
    yield put(projectActions.projectFailure(error.message ?? 'Failed to update status'));
  }
}

/**
 * Root project saga – watches for trigger actions.
 */
export default function* projectSaga() {
  yield takeLatest(projectActions.fetchProjectsRequest.type, fetchProjectsSaga);
  yield takeLatest(projectActions.createProjectRequest.type, createProjectSaga);
  yield takeLatest(projectActions.deleteProjectRequest.type, deleteProjectSaga);
  yield takeLatest(projectActions.updateProjectStatusRequest.type, updateProjectStatusSaga);
}
