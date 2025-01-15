<template>
  <section class="forgot-page">
    <div class="forgot-card">
      <header class="forgot-card__header">
        <h1>Reset your access</h1>
        <p>Enter the email you used to sign in and we’ll send a secure link to choose a new password.</p>
      </header>

      <form class="forgot-card__form" @submit.prevent="handleSubmit">
        <label>
          <span>Email address</span>
          <input v-model="email" type="email" placeholder="you@example.com" required />
        </label>

        <BaseButton class="forgot-card__submit" type="submit" :loading="submitting">Send reset link</BaseButton>
        <p v-if="message" class="forgot-card__message">{{ message }}</p>
      </form>

      <RouterLink class="forgot-card__back" :to="{ name: 'login' }">Return to sign in</RouterLink>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import { RouterLink } from 'vue-router';
import BaseButton from '../../components/ui/BaseButton.vue';
import { useNotifications } from '../../composables/useNotifications';
import '../../assets/styles/views/auth/forgot-password.css';

const email = ref('');
const submitting = ref(false);
const message = ref('');
const { notify } = useNotifications();

const handleSubmit = async () => {
  submitting.value = true;
  message.value = '';
  try {
    await new Promise((resolve) => setTimeout(resolve, 800));
    message.value = 'If an account exists for this address, a reset link is on its way.';
    notify({
      message: 'Reset instructions sent',
      description: 'Check your inbox and follow the secure link to create a new password.',
      variant: 'success',
    });
  } catch (error) {
    notify({
      message: 'Unable to send reset link',
      description: error?.message ?? 'Please try again in a moment.',
      variant: 'danger',
    });
  } finally {
    submitting.value = false;
  }
};
</script>
