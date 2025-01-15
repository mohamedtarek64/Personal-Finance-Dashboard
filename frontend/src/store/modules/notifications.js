import { defineStore } from 'pinia';

let nextId = 1;

export const useNotificationsStore = defineStore('notifications', {
  state: () => ({
    toasts: [],
  }),
  actions: {
    push(notification) {
      const toast = {
        id: nextId++,
        message: '',
        variant: 'info',
        timeout: 3200,
        ...notification,
      };

      this.toasts.push(toast);

      if (toast.timeout > 0) {
        window.setTimeout(() => this.dismiss(toast.id), toast.timeout);
      }

      return toast.id;
    },
    dismiss(id) {
      this.toasts = this.toasts.filter((toast) => toast.id !== id);
    },
    clear() {
      this.toasts = [];
    },
  },
});
// notifications store module
