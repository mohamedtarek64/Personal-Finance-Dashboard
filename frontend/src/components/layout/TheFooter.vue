<template>
  <footer class="footer">
    <p>
      © {{ currentYear }} Personal Finance Dashboard. Crafted with care to help you stay in control of your
      money.
    </p>
    <div class="footer__links">
      <RouterLink :to="{ name: 'reports' }">Reports</RouterLink>
      <RouterLink :to="{ name: 'settings' }">Settings</RouterLink>
      <a href="mailto:support@personalfinance.app">Support</a>
    </div>
  </footer>
</template>

<script setup>
import { RouterLink } from 'vue-router';

const currentYear = new Date().getFullYear();
</script>
