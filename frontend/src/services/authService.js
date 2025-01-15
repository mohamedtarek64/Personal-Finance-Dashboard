import { apiClient } from './api';

export const AuthService = {
  async login(credentials) {
    const deviceName = navigator.userAgent || 'web-client';
    const response = await apiClient.post('/auth/login', {
      ...credentials,
      device_name: deviceName,
    });

    return response.data;
  },

  async register(payload) {
    const deviceName = navigator.userAgent || 'web-client';
    const response = await apiClient.post('/auth/register', {
      ...payload,
      device_name: deviceName,
    });
    return response.data;
  },

  async me() {
    const response = await apiClient.get('/auth/me');
    return response.data?.data ?? response.data;
  },

  async logout() {
    return apiClient.post('/auth/logout');
  },
};
