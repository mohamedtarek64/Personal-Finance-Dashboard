<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import AppLayout from './components/layout/AppLayout.vue';
import BaseToast from './components/ui/BaseToast.vue';

const route = useRoute();
const isAuthRoute = computed(() => route.meta?.guestOnly === true);
</script>

<template>
  <div>
    <div v-if="isAuthRoute">
      <router-view />
    </div>
    <AppLayout v-else>
      <router-view />
    </AppLayout>
    <BaseToast />
  </div>
</template>
