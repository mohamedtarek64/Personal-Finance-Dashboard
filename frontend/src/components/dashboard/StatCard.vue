<template>
  <BaseCard>
    <div class="stat-card">
      <div class="stat-card__icon" :class="`stat-card__icon--${variant}`">
        <template v-if="icon">
          <BaseIcon :name="icon" size="28" />
        </template>
        <slot v-else name="icon" />
      </div>
      <div class="stat-card__content">
        <p class="stat-card__label">{{ label }}</p>
        <p class="stat-card__value">{{ value }}</p>
        <p v-if="hint" class="stat-card__hint">{{ hint }}</p>
      </div>
    </div>
  </BaseCard>
</template>

<script setup>
import BaseCard from '../ui/BaseCard.vue';
import BaseIcon from '../ui/BaseIcon.vue';

defineProps({
  icon: {
    type: String,
    default: '',
  },
  label: {
    type: String,
    default: '',
  },
  value: {
    type: String,
    default: '',
  },
  hint: {
    type: String,
    default: '',
  },
  variant: {
    type: String,
    default: 'primary',
  },
});
</script>
