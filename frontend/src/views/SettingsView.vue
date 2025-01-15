<template>
  <section class="settings-page">
    <header class="settings-hero">
      <div>
        <p class="settings-hero__eyebrow">Account control centre</p>
        <h1 class="settings-hero__title">Fine tune how Personal Finance Dashboard works for you</h1>
        <p class="settings-hero__description">
          Manage profile details, adjust currency preferences, and choose the alerts that keep you informed without
          overwhelming you.
        </p>
      </div>
      <div class="settings-hero__actions">
        <BaseButton variant="ghost">Download data export</BaseButton>
        <BaseButton>Sign out of all devices</BaseButton>
      </div>
    </header>

    <div class="settings-grid">
      <section class="settings-card">
        <header>
          <h2>Profile</h2>
          <p>Review core account details before adjusting preferences.</p>
        </header>
        <dl class="settings-profile">
          <div>
            <dt>Name</dt>
            <dd>{{ user?.name ?? 'Unknown' }}</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>{{ user?.email ?? 'Unknown' }}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>Active member</dd>
          </div>
        </dl>
      </section>

      <section class="settings-card">
        <header>
          <h2>Preferences</h2>
          <p>Choose default currency and whether to receive monthly summary alerts.</p>
        </header>
        <form class="settings-card__form" @submit.prevent="savePreferences">
          <label>
            <span>Currency</span>
            <select v-model="preferences.currency">
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="GBP">GBP</option>
              <option value="SAR">SAR</option>
            </select>
          </label>

          <label class="settings-card__toggle">
            <input v-model="preferences.notifications" type="checkbox" />
            <span>Receive monthly summary emails</span>
          </label>

          <footer class="settings-card__actions">
            <BaseButton type="submit">Save preferences</BaseButton>
          </footer>
        </form>
      </section>

      <section class="settings-card">
        <header>
          <h2>Security</h2>
          <p>Enable additional layers of protection to keep your finances secure.</p>
        </header>
        <ul class="settings-security">
          <li>
            <div>
              <strong>Two-factor authentication</strong>
              <p>Add an additional verification step when signing in.</p>
            </div>
            <BaseButton variant="ghost">Enable</BaseButton>
          </li>
          <li>
            <div>
              <strong>Session alerts</strong>
              <p>Receive an email when a new device signs into your account.</p>
            </div>
            <BaseButton variant="ghost">Manage</BaseButton>
          </li>
        </ul>
      </section>
    </div>
  </section>
</template>

<script setup>
import BaseButton from '../components/ui/BaseButton.vue';
import '../assets/styles/views/settings.css';
import { useAuthStore } from '../store/modules/auth';
import { useLocalStorage } from '../composables/useLocalStorage';
import { useNotifications } from '../composables/useNotifications';

const authStore = useAuthStore();
const user = authStore.user;

const { data: preferences } = useLocalStorage('pfd_preferences', {
  currency: 'USD',
  notifications: true,
});

const { notify } = useNotifications();

const savePreferences = () => {
  notify({
    message: 'Preferences saved',
    description: `Currency set to ${preferences.value.currency}`,
    variant: 'success',
  });
};
</script>
