<template>
  <BaseModal :open="open" :title="modalTitle" @close="$emit('close')">
    <TransactionForm
      :transaction="transaction"
      :categories="categories"
      :submitting="submitting"
      @submit="$emit('submit', $event)"
      @cancel="$emit('close')"
    />
  </BaseModal>
</template>

<script setup>
import { computed } from 'vue';
import BaseModal from '../../components/ui/BaseModal.vue';
import TransactionForm from './TransactionForm.vue';

const props = defineProps({
  open: {
    type: Boolean,
    default: false,
  },
  transaction: {
    type: Object,
    default: () => ({}),
  },
  categories: {
    type: Array,
    default: () => [],
  },
  submitting: {
    type: Boolean,
    default: false,
  },
});

defineEmits(['submit', 'close']);

const modalTitle = computed(() => (props.transaction?.id ? 'Update transaction' : 'Add transaction'));
</script>
