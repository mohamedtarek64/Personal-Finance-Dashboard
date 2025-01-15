import { computed, onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { useRouter, useRoute } from 'vue-router';
import { useAuthStore } from '../store/modules/auth';

export function useAuth() {
  const authStore = useAuthStore();
  const router = useRouter();
  const route = useRoute();

  const { user, token, loading, error } = storeToRefs(authStore);
  const isAuthenticated = computed(() => authStore.isAuthenticated);

  const initialise = () => {
    authStore.initialiseFromStorage();
    if (authStore.token) {
      authStore.fetchProfile().catch(() => {
        authStore.forceLogout();
        if (route.meta?.requiresAuth) {
          router.replace({ name: 'login' });
        }
      });
    }
  };

  const signIn = async (credentials) => {
    await authStore.login(credentials);
    const redirect = route.query.redirect;
    if (redirect) {
      await router.push(redirect);
      return;
    }
    await router.push({ name: 'dashboard' });
  };

  const signUp = async (payload) => {
    await authStore.register(payload);
    await router.push({ name: 'dashboard' });
  };

  const signOut = async () => {
    await authStore.logout();
    if (router.currentRoute.value.meta?.requiresAuth) {
      await router.replace({ name: 'login' });
    }
  };

  onMounted(() => initialise());

  return {
    user,
    token,
    loading,
    error,
    isAuthenticated,
    initialise,
    signIn,
    signUp,
    signOut,
  };
}
