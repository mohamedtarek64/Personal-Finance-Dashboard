import { defineStore } from 'pinia';
import { AuthService } from '../../services/authService';
import { useNotificationsStore } from './notifications';

const STORAGE_KEY = 'pfd_current_user';

const parseError = (error, fallback) => {
  const validationErrors = error?.response?.data?.errors;
  if (validationErrors && typeof validationErrors === 'object') {
    const firstField = Object.keys(validationErrors)[0];
    const fieldMessages = validationErrors[firstField];
    if (Array.isArray(fieldMessages) && fieldMessages.length > 0) {
      return fieldMessages[0];
    }
  }

  return error?.response?.data?.message ?? error?.message ?? fallback;
};

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: null,
    loading: false,
    error: null,
  }),
  getters: {
    isAuthenticated: (state) => Boolean(state.token),
    displayName: (state) => state.user?.name ?? '',
  },
  actions: {
    initialiseFromStorage() {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (!stored) return;

      try {
        const parsed = JSON.parse(stored);
        this.user = parsed.user ?? null;
        this.token = parsed.token ?? null;
      } catch (error) {
        window.localStorage.removeItem(STORAGE_KEY);
        console.error('Failed to parse stored auth payload', error);
      }
    },
    persistSession() {
      if (!this.user || !this.token) {
        window.localStorage.removeItem(STORAGE_KEY);
        return;
      }

      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          user: this.user,
          token: this.token,
        }),
      );
    },
    clearSession() {
      this.user = null;
      this.token = null;
      window.localStorage.removeItem(STORAGE_KEY);
    },
    async login(credentials) {
      this.loading = true;
      this.error = null;

      try {
        const response = await AuthService.login(credentials);
        this.user = response.user?.data ?? response.user ?? null;
        this.token = response.token ?? null;
        this.persistSession();
        const notifications = useNotificationsStore();
        notifications.push({
          message: `Welcome back${this.displayName ? `, ${this.displayName}` : ''}`.trim(),
          description: 'You are now signed in.',
          variant: 'success',
        });
      } catch (error) {
        this.error = parseError(error, 'Unable to sign in');
        const notifications = useNotificationsStore();
        notifications.push({
          message: 'Sign in failed',
          description: this.error,
          variant: 'danger',
        });
        throw error;
      } finally {
        this.loading = false;
      }
    },
    async register(payload) {
      this.loading = true;
      this.error = null;

      try {
        const response = await AuthService.register(payload);
        this.user = response.user?.data ?? response.user ?? null;
        this.token = response.token ?? null;
        this.persistSession();
        const notifications = useNotificationsStore();
        notifications.push({
          message: 'Account created',
          description: 'Welcome aboard! Your dashboard is ready.',
          variant: 'success',
        });
      } catch (error) {
        this.error = parseError(error, 'Unable to create account');
        const notifications = useNotificationsStore();
        notifications.push({
          message: 'Unable to create account',
          description: this.error,
          variant: 'danger',
        });
        throw error;
      } finally {
        this.loading = false;
      }
    },
    async fetchProfile() {
      if (!this.token) return null;
      this.loading = true;
      this.error = null;

      try {
        const profile = await AuthService.me();
        this.user = profile;
        this.persistSession();
        return profile;
      } catch (error) {
        this.error = parseError(error, 'Unable to load profile');
        throw error;
      } finally {
        this.loading = false;
      }
    },
    async logout() {
      this.loading = true;
      this.error = null;

      try {
        await AuthService.logout();
      } catch (error) {
        console.warn('Failed to notify API about logout', error);
      } finally {
        this.clearSession();
        const notifications = useNotificationsStore();
        notifications.push({
          message: 'Signed out',
          description: 'You have been signed out safely.',
          variant: 'info',
        });
        this.loading = false;
      }
    },
    async forceLogout() {
      this.loading = false;
      this.error = null;
      this.clearSession();
      const notifications = useNotificationsStore();
      notifications.push({
        message: 'Session ended',
        description: 'Please sign in again to continue.',
        variant: 'warning',
      });
    },
  },
});
