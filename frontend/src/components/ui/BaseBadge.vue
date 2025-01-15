<template>
  <span class="base-badge" :class="badgeClass">
    <slot />
  </span>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
  },
});

const badgeClass = computed(() => `base-badge--${props.variant}`);
</script>
