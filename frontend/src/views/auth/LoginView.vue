<template>
<section class="auth-page">
  <div class="login-hero">
    <div class="login-hero__glass">
      <div class="login-hero__badge">Personal Finance Dashboard</div>
      <h1 class="login-hero__title">Stay ahead of every transaction</h1>
      <p class="login-hero__description">
        Keep your budgets tight, track spending effortlessly, and hit every savings milestone.
      </p>
      <div class="login-hero__stats">
        <div class="login-hero__stat">
          <span class="login-hero__stat-label">Active budgets</span>
          <span class="login-hero__stat-value">12</span>
        </div>
        <div class="login-hero__stat">
          <span class="login-hero__stat-label">Goals completed</span>
          <span class="login-hero__stat-value">9</span>
        </div>
        <div class="login-hero__stat">
          <span class="login-hero__stat-label">Next payout</span>
          <span class="login-hero__stat-value">$1,420</span>
        </div>
      </div>
    </div>
  </div>

  <div class="login-card surface">
    <header class="login-card__header">
      <div>
        <h2 class="login-card__title">Sign in</h2>
        <p class="login-card__subtitle">Enter your credentials to continue organizing your finances.</p>
      </div>
      <RouterLink class="login-card__link" :to="{ name: 'register' }">Create account</RouterLink>
    </header>

    <form class="login-card__form" @submit.prevent="handleSubmit">
      <div class="login-card__social">
        <button class="login-card__social-btn" type="button">
          <BaseIcon name="lock-closed" size="18" />
          Continue with Google
        </button>
        <button class="login-card__social-btn login-card__social-btn--secondary" type="button">
          <BaseIcon name="briefcase" size="18" />
          Continue with Microsoft
        </button>
      </div>

      <div class="login-card__divider" role="presentation">
        <span>or use email</span>
      </div>

      <label class="login-card__field">
        <span>Email address</span>
        <input v-model="form.email" type="email" placeholder="you@example.com" required autocomplete="email" />
      </label>

      <label class="login-card__field">
        <span>Password</span>
        <input
          v-model="form.password"
          type="password"
          placeholder="Enter password"
          required
          minlength="8"
          autocomplete="current-password"
        />
      </label>

      <div class="login-card__actions">
        <label class="login-card__remember">
          <input type="checkbox" />
          <span>Remember me</span>
        </label>
        <a class="login-card__link" href="#">Forgot password?</a>
      </div>

      <BaseButton class="login-card__submit" type="submit" :loading="loading">Sign in</BaseButton>
      <p v-if="formError || error" class="login-card__error">{{ formError || error }}</p>
      <p class="login-card__policies">
        By continuing you agree to our
        <a href="#">Terms</a>
        and
        <a href="#">Privacy Policy</a>.
      </p>
    </form>
  </div>
</section>
</template>

<script setup>
import { reactive, ref } from 'vue';
import { RouterLink } from 'vue-router';
import '../../assets/styles/views/auth/login.css';
import BaseButton from '../../components/ui/BaseButton.vue';
import BaseIcon from '../../components/ui/BaseIcon.vue';
import { useAuth } from '../../composables/useAuth';

const { signIn, loading, error } = useAuth();

const form = reactive({
  email: '',
  password: '',
});

const formError = ref('');

const handleSubmit = async () => {
  formError.value = '';

  if (!form.email || !form.password) {
    formError.value = 'Email and password are required.';
    return;
  }

  if (form.password.length < 8) {
    formError.value = 'Password must be at least 8 characters.';
    return;
  }

  try {
    await signIn(form);
  } catch (error) {
    /* error surfaced through auth store */
  }
};
</script>
