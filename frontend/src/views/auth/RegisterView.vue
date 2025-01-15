<template>
  <section class="auth-register">
    <div class="register-card">
      <header class="register-card__header">
        <h2>Set up your dashboard</h2>
        <p>Unlock proactive budgets, smart alerts, and goal tracking tailored to your habits.</p>
      </header>

      <div class="register-card__progress">
        <div class="register-card__progress-bar">
          <div class="register-card__progress-fill" aria-hidden="true" />
        </div>
        <span>Getting started</span>
      </div>

      <form class="register-card__form" @submit.prevent="handleSubmit">
        <label class="register-card__field">
          <span>Your name</span>
          <input v-model="form.name" type="text" placeholder="Alex Johnson" required autocomplete="name" />
        </label>

        <label class="register-card__field">
          <span>Email address</span>
          <input v-model="form.email" type="email" placeholder="you@example.com" required autocomplete="email" />
        </label>

        <label class="register-card__field">
          <span>Password</span>
          <input
            v-model="form.password"
            type="password"
            placeholder="Create a secure password"
            required
            minlength="8"
            autocomplete="new-password"
          />
        </label>

        <label class="register-card__field">
          <span>Confirm password</span>
          <input
            v-model="form.passwordConfirmation"
            type="password"
            placeholder="Re-enter your password"
            required
            minlength="8"
            autocomplete="new-password"
          />
        </label>

        <label class="register-card__policies">
          <input type="checkbox" required />
          <span>I agree to receive budgeting insights and financial tips.</span>
        </label>

        <BaseButton class="register-card__submit" type="submit" :loading="loading">Create account</BaseButton>
        <p v-if="formError || error" class="login-card__error">{{ formError || error }}</p>
      </form>

      <p class="register-card__footer">
        Already tracking your finances?
        <RouterLink :to="{ name: 'login' }">Sign in instead</RouterLink>
      </p>
    </div>

    <aside class="register-cta">
      <div class="register-cta__panel">
        <div class="register-cta__status">
          <BaseIcon name="sparkles" size="18" />
          Financial momentum in motion
        </div>
        <h3 class="register-cta__title">Plan ahead and let your goals guide every transaction</h3>
        <p class="register-cta__description">
          Build flexible budgets, safeguard essential spending, and set savings journeys that adapt automatically.
        </p>
        <ul class="register-cta__features">
          <li><BaseIcon class="register-cta__feature-icon" name="check-circle" size="18" /> Zero-based budgeting templates ready to launch</li>
          <li><BaseIcon class="register-cta__feature-icon" name="arrow-trending-up" size="18" /> Predictive cash-flow insights updated daily</li>
          <li><BaseIcon class="register-cta__feature-icon" name="bell-alert" size="18" /> Actionable alerts before overspending happens</li>
        </ul>
      </div>
    </aside>
  </section>
</template>

<script setup>
import { reactive, ref } from 'vue';
import { RouterLink } from 'vue-router';
import '../../assets/styles/views/auth/register.css';
import BaseButton from '../../components/ui/BaseButton.vue';
import BaseIcon from '../../components/ui/BaseIcon.vue';
import { useAuth } from '../../composables/useAuth';

const { signUp, loading, error } = useAuth();

const form = reactive({
  name: '',
  email: '',
  password: '',
  passwordConfirmation: '',
});

const formError = ref('');

const handleSubmit = async () => {
  formError.value = '';

  if (form.password !== form.passwordConfirmation) {
    formError.value = 'Passwords do not match.';
    return;
  }

  try {
    await signUp({
      name: form.name,
      email: form.email,
      password: form.password,
      password_confirmation: form.passwordConfirmation,
    });
  } catch (error) {
    // Error is handled and surfaced via the auth store
  }
};
</script>
