<template>
  <tr class="transaction-item">
    <td>{{ formattedDate }}</td>
    <td>
      <div class="transaction-item__reference">
        <strong>{{ transaction.reference || 'Untitled' }}</strong>
        <span>{{ transaction.notes || 'No notes provided.' }}</span>
      </div>
    </td>
    <td>{{ transaction.category?.name ?? 'Uncategorised' }}</td>
    <td>
      <BaseBadge :variant="transaction.type === 'income' ? 'success' : 'danger'">
        {{ transaction.type }}
      </BaseBadge>
    </td>
    <td :class="`transaction-item__amount--${transaction.type}`">
      {{ transaction.type === 'income' ? '+' : '-' }}{{ formatCurrency(transaction.amount) }}
    </td>
    <td class="transaction-item__actions">
      <BaseButton size="sm" variant="ghost" @click="$emit('edit', transaction)">Edit</BaseButton>
      <BaseButton size="sm" variant="danger" @click="$emit('delete', transaction)">Delete</BaseButton>
    </td>
  </tr>
</template>

<script setup>
import { computed } from 'vue';
import BaseBadge from '../../components/ui/BaseBadge.vue';
import BaseButton from '../../components/ui/BaseButton.vue';
import { formatCurrency } from '../../utils/formatters';
import '../../assets/styles/components/transactions/transaction-item.css';

const props = defineProps({
  transaction: {
    type: Object,
    required: true,
  },
});

defineEmits(['edit', 'delete']);

const formattedDate = computed(() => new Date(props.transaction.occurred_on).toLocaleDateString());
</script>
