import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface UIState {
  isCreateProjectModalVisible: boolean;
  createProjectStep: number; // 1 or 2
}

const initialState: UIState = {
  isCreateProjectModalVisible: false,
  createProjectStep: 1,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setCreateProjectModalVisible(state, action: PayloadAction<boolean>) {
      state.isCreateProjectModalVisible = action.payload;
      if (!action.payload) {
        state.createProjectStep = 1;
      }
    },
    setCreateProjectStep(state, action: PayloadAction<number>) {
      state.createProjectStep = action.payload;
    },
  },
});

export const uiActions = uiSlice.actions;
export default uiSlice.reducer;
