import apiClient from './index';
import { type AuthInfo, type RegisterData, type User } from '../types/auth';

export const login = async (credentials: AuthInfo): Promise<void> => {
  await apiClient.post('/auth/login', credentials);
  return;
};

export const register = async (userData: RegisterData): Promise<void> => {
  await apiClient.post('/user', userData);
  return;
};

export const logout = async (): Promise<void> => {
  await apiClient.get('/auth/logout');
  return;
};

export const getUserProfile = async (): Promise<User> => {
  const response = await apiClient.get('/profile');
  return response.data;
};
