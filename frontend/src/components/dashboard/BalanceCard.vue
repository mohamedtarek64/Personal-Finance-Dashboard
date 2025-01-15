<template>
  <BaseCard title="Total Balance" :subtitle="subtitle">
    <div class="balance-card">
      <div class="balance-card__value">
        <span class="balance-card__currency">{{ currency }}</span>
        <span class="balance-card__amount">{{ formattedBalance }}</span>
      </div>

      <div class="balance-card__metrics">
        <div class="balance-card__metric">
          <p class="balance-card__metric-label">Income</p>
          <p class="balance-card__metric-value income">+{{ formatCurrency(income) }}</p>
        </div>
        <div class="balance-card__metric">
          <p class="balance-card__metric-label">Expenses</p>
          <p class="balance-card__metric-value expense">-{{ formatCurrency(expenses) }}</p>
        </div>
      </div>
    </div>
  </BaseCard>
</template>

<script setup>
import { computed } from 'vue';
import BaseCard from '../ui/BaseCard.vue';
import { formatCurrency } from '../../utils/formatters';

const props = defineProps({
  balance: {
    type: Number,
    default: 0,
  },
  income: {
    type: Number,
    default: 0,
  },
  expenses: {
    type: Number,
    default: 0,
  },
  currency: {
    type: String,
    default: 'USD',
  },
});

const formattedBalance = computed(() => formatCurrency(props.balance, props.currency));
const subtitle = computed(
  () => `Income ${formatCurrency(props.income, props.currency)} · Expenses ${formatCurrency(props.expenses, props.currency)}`,
);
</script>
