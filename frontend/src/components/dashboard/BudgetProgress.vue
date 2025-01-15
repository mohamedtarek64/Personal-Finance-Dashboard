<template>
  <BaseCard title="Budget Progress" subtitle="Monitor spending against planned limits">
    <ul class="budget-progress">
      <li v-for="budget in budgets" :key="budget.id" class="budget-progress__item">
        <div class="budget-progress__header">
          <div>
            <h4 class="budget-progress__name">{{ budget.name }}</h4>
            <p class="budget-progress__limit text-muted">{{ formatAmount(budget.amount) }} limit</p>
          </div>
          <BaseBadge :variant="progressBadgeVariant(budget)">
            {{ budgetUsage(budget).toFixed(0) }}%
          </BaseBadge>
        </div>
        <div class="budget-progress__bar">
          <div class="budget-progress__bar-fill" :style="{ width: `${Math.min(100, budgetUsage(budget))}%` }" />
        </div>
        <div class="budget-progress__footer">
          <span>{{ formatAmount(spentAmount(budget)) }} spent</span>
          <span>{{ formatAmount(Math.max(0, budget.amount - spentAmount(budget))) }} remaining</span>
        </div>
      </li>
    </ul>
    <p v-if="!budgets.length" class="text-muted">No budgets defined yet.</p>
  </BaseCard>
</template>

<script setup>
import BaseCard from '../ui/BaseCard.vue';
import BaseBadge from '../ui/BaseBadge.vue';
import { formatCurrency } from '../../utils/formatters';

const props = defineProps({
  budgets: {
    type: Array,
    default: () => [],
  },
  currency: {
    type: String,
    default: 'USD',
  },
});

const spentAmount = (budget) => {
  if (budget?.usage?.spent !== undefined) return Number(budget.usage.spent);
  return Number(budget.spent ?? 0);
};

const budgetUsage = (budget) => {
  const limit = Number(budget.amount ?? 0);
  if (!limit) return 0;
  return (spentAmount(budget) / limit) * 100;
};

const progressBadgeVariant = (budget) => {
  const usage = budgetUsage(budget);
  if (usage >= 100) return 'danger';
  if (usage >= (budget.alert_threshold ?? 80)) return 'warning';
  return 'primary';
};

const formatAmount = (amount) => formatCurrency(amount, props.currency);
</script>
