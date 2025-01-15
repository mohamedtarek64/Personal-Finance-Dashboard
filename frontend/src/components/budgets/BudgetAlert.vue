<template>
  <aside class="budget-alert" :class="`is-${variant}`">
    <div class="budget-alert__icon">!</div>
    <div>
      <strong class="budget-alert__title">{{ title }}</strong>
      <p class="budget-alert__message">
        <slot />
      </p>
    </div>
  </aside>
</template>

<script setup>
import '../../assets/styles/components/budgets/budget-alert.css';

defineProps({
  title: {
    type: String,
    default: 'Budget alert',
  },
  variant: {
    type: String,
    default: 'warning',
  },
});
</script>
