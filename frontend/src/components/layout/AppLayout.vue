<template>
  <div class="app-shell">
    <TheSidebar />
    <div class="app-shell__main">
      <TheHeader />
      <main class="page-wrapper fade-in-up">
        <slot />
      </main>
      <TheFooter />
    </div>

    <slot name="modals" />
    <slot name="toasts" />
  </div>
</template>

<script setup>
import TheHeader from './TheHeader.vue';
import TheSidebar from './TheSidebar.vue';
import TheFooter from './TheFooter.vue';
</script>
