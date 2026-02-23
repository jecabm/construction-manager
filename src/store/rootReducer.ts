import { combineReducers } from '@reduxjs/toolkit';
import { projectReducer } from './slices/project';
import { uiReducer } from './slices/ui';

const rootReducer = combineReducers({
  project: projectReducer,
  ui: uiReducer,
});

export default rootReducer;
