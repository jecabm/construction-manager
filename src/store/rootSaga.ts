import { all, fork } from 'redux-saga/effects';
import { projectSaga } from './slices/project';

/**
 * Root saga that forks all feature sagas.
 */
export default function* rootSaga() {
  yield all([fork(projectSaga)]);
}
