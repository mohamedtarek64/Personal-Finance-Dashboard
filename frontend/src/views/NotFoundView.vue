<template>
  <section class="not-found">
    <div class="not-found__panel">
      <div class="not-found__badge">Error 404</div>
      <h1 class="not-found__title">We can’t find the page you’re looking for</h1>
      <p class="not-found__description">
        The link might be outdated or the address could be misspelled. Let’s get you back to managing your finances.
      </p>
      <div class="not-found__actions">
        <BaseButton @click="$router.push({ name: 'dashboard' })">Go to dashboard</BaseButton>
        <BaseButton variant="ghost" @click="$router.back()">Return to previous page</BaseButton>
      </div>
    </div>
    <div class="not-found__visual" aria-hidden="true">
      <div class="not-found__planet" />
      <div class="not-found__orbit">
        <span />
        <span />
        <span />
      </div>
    </div>
  </section>
</template>

<script setup>
import BaseButton from '../components/ui/BaseButton.vue';
import '../assets/styles/views/not-found.css';
</script>
