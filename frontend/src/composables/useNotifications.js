import { computed } from 'vue';
import { useNotificationsStore } from '../store/modules/notifications';

export function useNotifications() {
  const notificationsStore = useNotificationsStore();

  const toasts = computed(() => notificationsStore.toasts);

  const notify = (payload) => notificationsStore.push(payload);
  const dismiss = (id) => notificationsStore.dismiss(id);
  const clear = () => notificationsStore.clear();

  return {
    toasts,
    notify,
    dismiss,
    clear,
  };
}
