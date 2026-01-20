import { call, put, takeLatest } from 'redux-saga/effects';
import { PayloadAction } from '@reduxjs/toolkit';
import { coursesActions } from './coursesSlice';
import { courseService } from '@/services/courseService';
import { Course } from '@/types/course';

function* fetchCoursesSaga() {
  try {
    const courses: Course[] = yield call(courseService.getAllCourses);
    yield put(coursesActions.fetchCoursesSuccess(courses));
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to fetch courses';
    yield put(coursesActions.fetchCoursesFailure(errorMessage));
  }
}

function* fetchCoursesByLevelSaga(action: PayloadAction<string>) {
  try {
    const courses: Course[] = yield call(courseService.getCoursesByLevel, action.payload);
    yield put(coursesActions.fetchCoursesSuccess(courses));
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to fetch courses by level';
    yield put(coursesActions.fetchCoursesFailure(errorMessage));
  }
}

function* fetchCourseByIdSaga(action: PayloadAction<string>) {
  try {
    const course: Course = yield call(courseService.getCourseById, action.payload);
    yield put(coursesActions.fetchCourseByIdSuccess(course));
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to fetch course';
    yield put(coursesActions.fetchCourseByIdFailure(errorMessage));
  }
}

export default function* coursesSaga() {
  yield takeLatest(coursesActions.fetchCoursesRequest.type, fetchCoursesSaga);
  yield takeLatest(coursesActions.fetchCoursesByLevelRequest.type, fetchCoursesByLevelSaga);
  yield takeLatest(coursesActions.fetchCourseByIdRequest.type, fetchCourseByIdSaga);
}
