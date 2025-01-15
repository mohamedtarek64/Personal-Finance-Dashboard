<template>
  <div class="base-alert" :class="`base-alert--${variant}`" role="alert">
    <strong v-if="title" class="base-alert__title">{{ title }}</strong>
    <slot />
  </div>
</template>

<script setup>
defineProps({
  variant: {
    type: String,
    default: 'info',
  },
  title: {
    type: String,
    default: '',
  },
});
</script>
