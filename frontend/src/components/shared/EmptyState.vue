<template>
  <div class="empty-state">
    <div class="empty-state__icon" aria-hidden="true">📭</div>
    <h3>{{ title }}</h3>
    <p>{{ description }}</p>
    <BaseButton v-if="actionLabel" variant="ghost" @click="$emit('action')">
      {{ actionLabel }}
    </BaseButton>
  </div>
</template>

<script setup>
import BaseButton from '../../components/ui/BaseButton.vue';
import '../../assets/styles/components/shared/empty-state.css';

defineProps({
  title: {
    type: String,
    default: 'Nothing to show yet',
  },
  description: {
    type: String,
    default: 'Start by adding your first record to see data here.',
  },
  actionLabel: {
    type: String,
    default: '',
  },
});

defineEmits(['action']);
</script>
