<template>
  <div class="error-message" role="alert">
    <div class="error-message__icon">
      <BaseIcon name="exclamation-triangle" size="24" />
    </div>
    <div>
      <strong>{{ title }}</strong>
      <p>{{ message }}</p>
    </div>
  </div>
</template>

<script setup>
import '../../assets/styles/components/shared/error-message.css';
import BaseIcon from '../ui/BaseIcon.vue';

defineProps({
  title: {
    type: String,
    default: 'Something went wrong',
  },
  message: {
    type: String,
    default: 'Please try again or contact support if the issue persists.',
  },
});
</script>
