<template>
  <div class="loading-spinner" role="status" aria-live="polite">
    <span class="loading-spinner__indicator" />
    <p v-if="message">{{ message }}</p>
  </div>
</template>

<script setup>
import '../../assets/styles/components/shared/loading-spinner.css';

defineProps({
  message: {
    type: String,
    default: '',
  },
});
</script>
