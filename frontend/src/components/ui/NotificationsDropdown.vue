<template>
  <transition name="fade">
    <section
      v-if="show"
      class="notifications-dropdown"
      role="dialog"
      aria-label="Notifications"
    >
      <header class="notifications-dropdown__header">
        <h3 class="notifications-dropdown__title">Notifications</h3>
        <button class="notifications-dropdown__close" type="button" @click="emit('close')">
          <span aria-hidden="true">&times;</span>
          <span class="sr-only">Close notifications</span>
        </button>
      </header>

      <p v-if="!items.length" class="notifications-dropdown__empty text-muted">
        You're all caught up.
      </p>

      <ul v-else class="notifications-dropdown__list">
        <li
          v-for="notification in items"
          :key="notification.id"
          class="notifications-dropdown__item"
          :class="`notifications-dropdown__item--${notification.variant}`"
        >
          <div class="notifications-dropdown__item-header">
            <p class="notifications-dropdown__message">{{ notification.message }}</p>
            <button
              class="notifications-dropdown__dismiss"
              type="button"
              @click="dismiss(notification.id)"
            >
              <span aria-hidden="true">&times;</span>
              <span class="sr-only">Dismiss notification</span>
            </button>
          </div>
          <p v-if="notification.description" class="notifications-dropdown__description text-muted">
            {{ notification.description }}
          </p>
        </li>
      </ul>

      <footer v-if="items.length" class="notifications-dropdown__footer">
        <button class="notifications-dropdown__clear" type="button" @click="clearAll">
          Clear all
        </button>
      </footer>
    </section>
  </transition>
</template>

<script setup>
import { computed } from 'vue';
import { useNotificationsStore } from '../../store/modules/notifications';

const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['close']);

const notificationsStore = useNotificationsStore();

const items = computed(() => [...notificationsStore.toasts].reverse());

const dismiss = (id) => {
  notificationsStore.dismiss(id);
};

const clearAll = () => {
  notificationsStore.clear();
  emit('close');
};
</script>
