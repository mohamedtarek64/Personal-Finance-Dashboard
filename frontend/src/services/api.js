import axios from 'axios';
import { useAuthStore } from '../store/modules/auth';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  timeout: 12000,
  withCredentials: false,
});

apiClient.interceptors.request.use(
  (config) => {
    try {
      const authStore = useAuthStore();
      if (authStore.token) {
        config.headers.Authorization = `Bearer ${authStore.token}`;
      }
    } catch {
      const stored = window.localStorage.getItem('pfd_current_user');
      if (stored) {
        try {
          const { token } = JSON.parse(stored);
          if (token) {
            config.headers.Authorization = `Bearer ${token}`;
          }
        } catch (error) {
          console.error('Unable to parse auth storage payload', error);
          window.localStorage.removeItem('pfd_current_user');
        }
      }
    }

    return config;
  },
  (error) => Promise.reject(error),
);

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      try {
        const authStore = useAuthStore();
        await authStore.forceLogout();
      } catch (storeError) {
        console.error(storeError);
      }
    }
    return Promise.reject(error);
  },
);
