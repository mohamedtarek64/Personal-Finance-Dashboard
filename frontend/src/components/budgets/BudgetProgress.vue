<template>
  <section class="budget-progress">
    <header class="budget-progress__header">
      <h3>Budget utilisation</h3>
      <span>{{ totalUsage.toFixed(0) }}% average usage</span>
    </header>

    <ul class="budget-progress__list">
      <li v-for="budget in items" :key="budget.id" class="budget-progress__item">
        <div class="budget-progress__meta">
          <span class="budget-progress__name">{{ budget.name }}</span>
          <span class="budget-progress__amount">{{ formatCurrency(budget.amount) }}</span>
        </div>
        <div class="budget-progress__bar">
          <div
            class="budget-progress__fill"
            :class="`is-${variant(budget)}`"
            :style="{ width: `${Math.min(usage(budget), 100)}%` }"
          />
        </div>
        <div class="budget-progress__footer">
          <span>{{ usage(budget).toFixed(0) }}% used</span>
          <span>{{ formatCurrency(spent(budget)) }} spent</span>
        </div>
      </li>
    </ul>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import '../../assets/styles/components/budgets/budget-progress.css';
import { formatCurrency } from '../../utils/formatters';

const props = defineProps({
  items: {
    type: Array,
    default: () => [],
  },
});

const spent = (budget) => budget?.usage?.spent ?? budget.spent ?? 0;
const usage = (budget) => {
  if (!budget.amount) return 0;
  return (spent(budget) / budget.amount) * 100;
};

const variant = (budget) => {
  const value = usage(budget);
  if (value >= 100) return 'danger';
  if (value >= (budget.alert_threshold ?? 80)) return 'warning';
  return 'success';
};

const totalUsage = computed(() => {
  if (!props.items.length) return 0;
  const sum = props.items.reduce((acc, item) => acc + usage(item), 0);
  return sum / props.items.length;
});
</script>
