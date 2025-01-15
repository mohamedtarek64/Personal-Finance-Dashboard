<template>
  <BaseCard title="Recent Transactions" subtitle="Latest recorded income and expenses">
    <ul class="recent-transactions">
      <li v-for="transaction in transactions" :key="transaction.id" class="recent-transactions__item">
        <div class="recent-transactions__meta">
          <p class="recent-transactions__reference">{{ transaction.reference ?? 'Untitled transaction' }}</p>
          <p class="recent-transactions__date text-muted">{{ formatDate(transaction.occurred_on) }}</p>
        </div>
        <div class="recent-transactions__amount" :class="transaction.type">
          {{ transaction.type === 'income' ? '+' : '-' }}{{ formatAmount(transaction.amount) }}
        </div>
      </li>
    </ul>
    <p v-if="!transactions.length" class="text-muted">No transactions recorded yet.</p>
  </BaseCard>
</template>

<script setup>
import BaseCard from '../ui/BaseCard.vue';
import { formatCurrency, formatDate } from '../../utils/formatters';

const props = defineProps({
  transactions: {
    type: Array,
    default: () => [],
  },
  currency: {
    type: String,
    default: 'USD',
  },
});

const formatAmount = (value) => formatCurrency(value, props.currency);
</script>
