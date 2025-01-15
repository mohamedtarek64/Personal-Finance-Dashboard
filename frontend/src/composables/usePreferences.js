import { computed } from 'vue';
import { useLocalStorage } from './useLocalStorage';

const DEFAULT_PREFERENCES = {
  currency: 'USD',
  notifications: true,
};

export function usePreferences() {
  const { data } = useLocalStorage('pfd_preferences', DEFAULT_PREFERENCES);

  const currency = computed(() => data.value?.currency ?? DEFAULT_PREFERENCES.currency);
  const notificationsEnabled = computed(() => data.value?.notifications !== false);

  return {
    preferences: data,
    currency,
    notificationsEnabled,
  };
}

