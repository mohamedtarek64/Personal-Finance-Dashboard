<template>
  <article class="goal-card">
    <header class="goal-card__header">
      <div>
        <h3>{{ goal.name }}</h3>
        <p>{{ goal.description || 'No description provided.' }}</p>
      </div>
      <BaseBadge :variant="statusVariant">{{ goal.status }}</BaseBadge>
    </header>

    <section class="goal-card__body">
      <div class="goal-card__metrics">
        <div>
          <span>Target</span>
          <strong>{{ formatCurrency(goal.target_amount) }}</strong>
        </div>
        <div>
          <span>Saved</span>
          <strong>{{ formatCurrency(goal.current_amount) }}</strong>
        </div>
      </div>
      <div class="goal-card__progress">
        <div class="goal-card__progress-bar">
          <div class="goal-card__progress-fill" :style="{ width: `${progress.toFixed(0)}%` }" />
        </div>
        <span>{{ progress.toFixed(0) }}% complete</span>
      </div>
    </section>

    <footer class="goal-card__footer">
      <div class="goal-card__deadline">
        <span>Deadline</span>
        <strong>{{ deadline }}</strong>
      </div>
      <div class="goal-card__actions">
        <BaseButton size="sm" variant="ghost" @click="$emit('edit', goal)">Edit</BaseButton>
        <BaseButton size="sm" variant="danger" @click="$emit('delete', goal)">Delete</BaseButton>
      </div>
    </footer>
  </article>
</template>

<script setup>
import { computed } from 'vue';
import BaseBadge from '../../components/ui/BaseBadge.vue';
import BaseButton from '../../components/ui/BaseButton.vue';
import { formatCurrency } from '../../utils/formatters';
import '../../assets/styles/components/goals/goal-card.css';

const props = defineProps({
  goal: {
    type: Object,
    required: true,
  },
});

defineEmits(['edit', 'delete']);

const progress = computed(() => {
  if (!props.goal.target_amount) return 0;
  return Math.min((props.goal.current_amount / props.goal.target_amount) * 100, 100);
});

const statusVariant = computed(() => {
  switch (props.goal.status) {
    case 'completed':
      return 'success';
    case 'in_progress':
      return 'primary';
    default:
      return 'neutral';
  }
});

const deadline = computed(() => {
  if (!props.goal.target_date) return 'Flexible';
  return new Date(props.goal.target_date).toLocaleDateString();
});
</script>
