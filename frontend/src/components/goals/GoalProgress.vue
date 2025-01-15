<template>
  <section class="goal-progress">
    <div class="goal-progress__ring">
      <svg viewBox="0 0 120 120">
        <defs>
          <linearGradient id="goal-progress-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#2563eb" />
            <stop offset="100%" stop-color="#60a5fa" />
          </linearGradient>
        </defs>
        <circle class="goal-progress__background" cx="60" cy="60" r="54" />
        <circle
          class="goal-progress__indicator"
          cx="60"
          cy="60"
          r="54"
          :stroke-dasharray="circumference"
          :stroke-dashoffset="dashOffset"
        />
        <text x="60" y="64" text-anchor="middle" class="goal-progress__percentage">
          {{ progress.toFixed(0) }}%
        </text>
      </svg>
    </div>
    <div class="goal-progress__metrics">
      <div>
        <span>Saved</span>
        <strong>{{ formatCurrency(goal.current_amount) }}</strong>
      </div>
      <div>
        <span>Target</span>
        <strong>{{ formatCurrency(goal.target_amount) }}</strong>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import '../../assets/styles/components/goals/goal-progress.css';
import { formatCurrency } from '../../utils/formatters';

const props = defineProps({
  goal: {
    type: Object,
    required: true,
  },
});

const progress = computed(() => {
  if (!props.goal.target_amount) return 0;
  return Math.min((props.goal.current_amount / props.goal.target_amount) * 100, 100);
});

const circumference = 2 * Math.PI * 54;
const dashOffset = computed(() => circumference - (circumference * progress.value) / 100);
</script>
