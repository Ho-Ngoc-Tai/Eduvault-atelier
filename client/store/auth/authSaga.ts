import { call, put, takeLatest } from 'redux-saga/effects';
import { PayloadAction } from '@reduxjs/toolkit';
import { authActions } from './authSlice';
import { authService } from '@/services/authService';
import { LoginCredentials, RegisterData, AuthResponse } from '@/types/user';

function* loginSaga(action: PayloadAction<LoginCredentials>) {
  try {
    const response: AuthResponse = yield call(authService.login, action.payload);
    
    // Save to localStorage
    localStorage.setItem('token', response.token);
    localStorage.setItem('user', JSON.stringify(response.user));
    
    yield put(authActions.loginSuccess(response));
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Login failed';
    yield put(authActions.loginFailure(errorMessage));
  }
}

function* registerSaga(action: PayloadAction<RegisterData>) {
  try {
    const response: AuthResponse = yield call(authService.register, action.payload);
    
    // Save to localStorage
    localStorage.setItem('token', response.token);
    localStorage.setItem('user', JSON.stringify(response.user));
    
    yield put(authActions.registerSuccess(response));
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Registration failed';
    yield put(authActions.registerFailure(errorMessage));
  }
}

function* logoutSaga() {
  try {
    yield call(authService.logout);
  } catch (error) {
    console.error('Logout error:', error);
  }
}

export default function* authSaga() {
  yield takeLatest(authActions.loginRequest.type, loginSaga);
  yield takeLatest(authActions.registerRequest.type, registerSaga);
  yield takeLatest(authActions.logout.type, logoutSaga);
}
