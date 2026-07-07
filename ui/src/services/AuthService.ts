import { apiFetch } from './apiClient';

export interface LoginRequest {
  email: string;
  password?: string;
}

export interface RegisterRequest {
  email: string;
  password?: string;
  fullName: string;
  phoneNumber: string;
}

export interface LoginResponse {
  id: number;
  email: string;
  fullName: string;
  phoneNumber: string;
  role: string;
  token: string;
}

class AuthService {
  /**
   * Log in user using credentials
   */
  async login(request: LoginRequest): Promise<LoginResponse> {
    return apiFetch<LoginResponse>('/api/Auth/login', {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  /**
   * Register a new user
   */
  async register(request: RegisterRequest): Promise<LoginResponse> {
    return apiFetch<LoginResponse>('/api/Auth/register', {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  /**
   * Verify token validity
   */
  async verify(): Promise<{ isValid: boolean; userId: string }> {
    return apiFetch<{ isValid: boolean; userId: string }>('/api/Auth/verify', {
      method: 'GET',
    });
  }
}

export default new AuthService();
