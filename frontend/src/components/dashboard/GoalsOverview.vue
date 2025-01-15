<template>
  <BaseCard title="Goals" subtitle="Track your long-term milestones">
    <ul class="goals-overview">
      <li v-for="goal in goals" :key="goal.id" class="goals-overview__item">
        <div class="goals-overview__header">
          <h4 class="goals-overview__name">{{ goal.name }}</h4>
          <BaseBadge :variant="goal.status === 'completed' ? 'success' : 'primary'">
            {{ statusLabel(goal.status) }}
          </BaseBadge>
        </div>
        <p v-if="goal.target_date" class="goals-overview__deadline text-muted">
          Target {{ formatDate(goal.target_date) }}
        </p>
        <div class="goals-overview__progress">
          <div class="goals-overview__progress-bar">
            <div class="goals-overview__progress-fill" :style="{ width: `${progress(goal)}%` }" />
          </div>
          <div class="goals-overview__progress-stats">
            <span>{{ formatAmount(goal.current_amount) }} saved</span>
            <span>{{ formatAmount(goal.target_amount) }} target</span>
          </div>
        </div>
      </li>
    </ul>
    <p v-if="!goals.length" class="text-muted">Create your first saving goal to begin tracking progress.</p>
  </BaseCard>
</template>

<script setup>
import BaseCard from '../ui/BaseCard.vue';
import BaseBadge from '../ui/BaseBadge.vue';
import { formatCurrency, formatDate } from '../../utils/formatters';

const props = defineProps({
  goals: {
    type: Array,
    default: () => [],
  },
  currency: {
    type: String,
    default: 'USD',
  },
});

const progress = (goal) => {
  if (!goal.target_amount) return 0;
  return Math.min(100, (Number(goal.current_amount ?? 0) / Number(goal.target_amount)) * 100);
};

const statusLabel = (status) => {
  if (status === 'completed') return 'Completed';
  if (status === 'in_progress') return 'In Progress';
  return 'Planned';
};

const formatAmount = (value) => formatCurrency(value, props.currency);
</script>
