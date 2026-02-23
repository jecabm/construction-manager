import { RootState } from '../../index';

export const selectIsCreateProjectModalVisible = (state: RootState) =>
  state.ui.isCreateProjectModalVisible;

export const selectCreateProjectStep = (state: RootState) =>
  state.ui.createProjectStep;
