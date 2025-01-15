<template>
  <article class="budget-card">
    <header class="budget-card__header">
      <div>
        <h3 class="budget-card__title">{{ budget.name }}</h3>
        <p class="budget-card__subtitle">
          {{ budget.category?.name ?? 'Uncategorised' }} ·
          {{ formattedPeriod }}
        </p>
      </div>
      <BaseBadge :variant="statusVariant">
        {{ budget.is_active ? 'Active' : 'Paused' }}
      </BaseBadge>
    </header>

    <section class="budget-card__body">
      <div class="budget-card__metric">
        <span>Allocated</span>
        <strong>{{ formatCurrency(budget.amount) }}</strong>
      </div>
      <div class="budget-card__metric">
        <span>Spent</span>
        <strong :class="{ 'is-over': usagePercentage >= 100 }">
          {{ formatCurrency(spentAmount) }}
        </strong>
      </div>
      <div class="budget-card__progress">
        <div class="budget-card__progress-bar">
          <div
            class="budget-card__progress-fill"
            :style="{ width: `${Math.min(usagePercentage, 100)}%` }"
          />
        </div>
        <span>{{ usagePercentage.toFixed(0) }}% used</span>
      </div>
    </section>

    <footer class="budget-card__footer">
      <BaseButton size="sm" variant="ghost" @click="$emit('edit', budget)">
        Edit
      </BaseButton>
      <BaseButton size="sm" variant="danger" @click="$emit('delete', budget)">
        Delete
      </BaseButton>
    </footer>
  </article>
</template>

<script setup>
import { computed } from 'vue';
import BaseBadge from '../../components/ui/BaseBadge.vue';
import BaseButton from '../../components/ui/BaseButton.vue';
import { formatCurrency } from '../../utils/formatters';
import '../../assets/styles/components/budgets/budget-card.css';

const props = defineProps({
  budget: {
    type: Object,
    required: true,
  },
});

defineEmits(['edit', 'delete']);

const spentAmount = computed(() => props.budget?.usage?.spent ?? props.budget.spent ?? 0);
const usagePercentage = computed(() => {
  if (!props.budget.amount) return 0;
  return (spentAmount.value / props.budget.amount) * 100;
});

const statusVariant = computed(() => {
  if (!props.budget.is_active) return 'neutral';
  if (usagePercentage.value >= (props.budget.alert_threshold ?? 80)) return 'warning';
  return 'success';
});

const formattedPeriod = computed(() => {
  if (!props.budget.period_start || !props.budget.period_end) return 'Flexible period';
  const start = new Date(props.budget.period_start).toLocaleDateString();
  const end = new Date(props.budget.period_end).toLocaleDateString();
  return `${start} → ${end}`;
});
</script>
