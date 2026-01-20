import api from './api';
import { LoginCredentials, RegisterData, AuthResponse } from '@/types/user';

const USER_SERVICE_URL = 'http://localhost:3001/users';

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await api.post(`${USER_SERVICE_URL}/login`, credentials);
    return response.data;
  },

  async register(data: RegisterData): Promise<AuthResponse> {
    const response = await api.post(`${USER_SERVICE_URL}/register`, data);
    return response.data;
  },

  async getCurrentUser() {
    const response = await api.get(`${USER_SERVICE_URL}/me`);
    return response.data;
  },

  async logout() {
    // Clear local storage
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },
};
