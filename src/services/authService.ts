import api from './api';
import { RegisterData, LoginCredentials, AuthResponse } from '@/types/user';

export const register = async (data: RegisterData): Promise<AuthResponse> => {
  const { data: response } = await api.post<AuthResponse>('/register', data);
  return response;
};

export const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  const { data: response } = await api.post<AuthResponse>('/login', credentials);
  return response;
};

export const authService = {
  register,
  login, // Podrías agregar más funciones después
};