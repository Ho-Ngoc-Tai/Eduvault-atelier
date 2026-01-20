import { all } from 'redux-saga/effects';
import authSaga from './auth/authSaga';
import coursesSaga from './courses/coursesSaga';

export default function* rootSaga() {
  yield all([
    authSaga(),
    coursesSaga(),
  ]);
}
