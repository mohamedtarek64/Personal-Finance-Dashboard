<template>
  <header class="header">
    <div>
      <p class="header__greeting">{{ greeting }}</p>
      <p class="header__date text-muted">{{ today }}</p>
    </div>

    <div class="header__actions">
      <label class="header__search">
        <span class="sr-only">Search transactions</span>
        <input v-model="searchTerm" type="search" placeholder="Search transactions, budgets, goals…" />
      </label>

      <div class="header__action-group" ref="notificationsGroup">
        <button
          class="header__action"
          :class="{
            'header__action--active': notificationsOpen,
            'header__action--badge': notificationsCount > 0,
          }"
          type="button"
          @click="toggleNotifications"
          aria-haspopup="dialog"
          :aria-expanded="notificationsOpen"
        >
          <BaseIcon name="bell" size="20" />
          <span class="sr-only">Open notifications</span>
          <span v-if="notificationsCount > 0" class="header__action-indicator">{{ notificationsCount }}</span>
        </button>

        <NotificationsDropdown
          :show="notificationsOpen"
          @close="closeNotifications"
        />
      </div>

      <button class="header__action" type="button" @click="toggleTheme">
        <BaseIcon :name="themeIcon" size="20" />
        <span class="sr-only">Toggle theme</span>
      </button>

      <div class="header__profile">
        <div class="header__avatar">{{ initials }}</div>
        <div>
          <p class="header__name">{{ displayName }}</p>
          <button class="header__sign-out" type="button" @click="handleSignOut">Sign out</button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import NotificationsDropdown from '../ui/NotificationsDropdown.vue';
import BaseIcon from '../ui/BaseIcon.vue';
import { useNotificationsStore } from '../../store/modules/notifications';
import { useAuthStore } from '../../store/modules/auth';

const authStore = useAuthStore();
const router = useRouter();
const notificationsStore = useNotificationsStore();

const searchTerm = ref('');
const notificationsOpen = ref(false);
const notificationsGroup = ref(null);

const today = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
  year: 'numeric',
}).format(new Date());

const greeting = computed(() => {
  const hours = new Date().getHours();
  if (hours < 12) return 'Good morning';
  if (hours < 18) return 'Good afternoon';
  return 'Good evening';
});

const displayName = computed(() => authStore.displayName || 'Guest User');

const initials = computed(() => {
  if (!authStore.user?.name) return 'GU';
  return authStore.user.name
    .split(' ')
    .map((part) => part.charAt(0).toUpperCase())
    .slice(0, 2)
    .join('');
});

const notificationsCount = computed(() => notificationsStore.toasts.length);

const themePrefKey = 'pfd_theme';
const theme = ref(window.localStorage.getItem(themePrefKey) ?? 'light');
const themeIcon = computed(() => (theme.value === 'light' ? 'moon' : 'sun'));

const applyTheme = () => {
  const root = document.documentElement;
  root.setAttribute('data-theme', theme.value);
  window.localStorage.setItem(themePrefKey, theme.value);
};

const toggleNotifications = () => {
  notificationsOpen.value = !notificationsOpen.value;
};

const closeNotifications = () => {
  notificationsOpen.value = false;
};

const handleClickOutside = (event) => {
  if (!notificationsOpen.value) return;
  if (notificationsGroup.value?.contains(event.target)) return;
  notificationsOpen.value = false;
};

const handleEscape = (event) => {
  if (!notificationsOpen.value) return;
  if (event.key === 'Escape') {
    notificationsOpen.value = false;
  }
};

const toggleTheme = () => {
  theme.value = theme.value === 'light' ? 'dark' : 'light';
  applyTheme();
  notificationsStore.push({
    message: `Switched to ${theme.value} mode`,
    variant: 'info',
  });
};

const handleSignOut = async () => {
  await authStore.logout();
  await router.push({ name: 'login' });
};

onMounted(() => {
  document.addEventListener('mousedown', handleClickOutside);
  document.addEventListener('keydown', handleEscape);
  applyTheme();
});

onBeforeUnmount(() => {
  document.removeEventListener('mousedown', handleClickOutside);
  document.removeEventListener('keydown', handleEscape);
});
</script>
