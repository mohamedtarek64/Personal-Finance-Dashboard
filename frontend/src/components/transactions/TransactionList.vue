<template>
  <div class="transaction-list">
    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Reference</th>
          <th>Category</th>
          <th>Type</th>
          <th>Amount</th>
          <th />
        </tr>
      </thead>
      <tbody>
        <TransactionItem
          v-for="transaction in transactions"
          :key="transaction.id"
          :transaction="transaction"
          @edit="$emit('edit', $event)"
          @delete="$emit('delete', $event)"
        />
        <tr v-if="!transactions.length">
          <td colspan="6" class="transaction-list__empty">No transactions available.</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import TransactionItem from './TransactionItem.vue';
import '../../assets/styles/components/transactions/transaction-list.css';

defineProps({
  transactions: {
    type: Array,
    default: () => [],
  },
});

defineEmits(['edit', 'delete']);
</script>
