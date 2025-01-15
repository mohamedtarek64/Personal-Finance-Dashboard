import { useAuthStore } from '../store/modules/auth';

export const authGuard = async (to, from, next) => {
  const authStore = useAuthStore();

  if (!authStore.isAuthenticated) {
    authStore.initialiseFromStorage();
  }

  if (authStore.token && !authStore.user) {
    try {
      await authStore.fetchProfile();
    } catch (error) {
      await authStore.forceLogout();
      return next({ name: 'login', query: { redirect: to.fullPath } });
    }
  }

  if (!authStore.isAuthenticated) {
    return next({ name: 'login', query: { redirect: to.fullPath } });
  }

  return next();
};

export const guestGuard = (to, from, next) => {
  const authStore = useAuthStore();

  if (!authStore.isAuthenticated) {
    authStore.initialiseFromStorage();
  }

  if (authStore.isAuthenticated) {
    return next({ name: 'dashboard' });
  }

  return next();
};
