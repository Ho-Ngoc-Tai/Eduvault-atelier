export interface User {
  _id: string;
  username: string;
  email: string;
  role: 'admin' | 'instructor' | 'student';
  createdAt?: string;
  updatedAt?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  role: 'admin' | 'instructor' | 'student';
}

export interface AuthResponse {
  token: string;
  user: User;
}
