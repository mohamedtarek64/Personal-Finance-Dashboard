<template>
  <form class="transaction-form" @submit.prevent="handleSubmit">
    <div class="transaction-form__grid">
      <label>
        <span>Type</span>
        <select v-model="localTransaction.type" required>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
      </label>

      <label>
        <span>Amount</span>
        <input v-model.number="localTransaction.amount" type="number" min="0" step="0.01" required />
      </label>

      <label>
        <span>Date</span>
        <input v-model="localTransaction.occurred_on" type="date" required />
      </label>

      <label>
        <span>Category</span>
        <select v-model="localTransaction.category_id">
          <option :value="null">Uncategorised</option>
          <option v-for="category in categories" :key="category.id" :value="category.id">
            {{ category.name }}
          </option>
        </select>
      </label>
    </div>

    <label>
      <span>Reference</span>
      <input v-model="localTransaction.reference" type="text" placeholder="Invoice #123" />
    </label>

    <label>
      <span>Notes</span>
      <textarea v-model="localTransaction.notes" rows="3" placeholder="Optional description" />
    </label>

    <footer class="transaction-form__actions">
      <BaseButton type="button" variant="ghost" @click="$emit('cancel')">Cancel</BaseButton>
      <BaseButton type="submit" :loading="submitting">{{ submitLabel }}</BaseButton>
    </footer>
  </form>
</template>

<script setup>
import { computed, reactive, watch } from 'vue';
import BaseButton from '../../components/ui/BaseButton.vue';
import '../../assets/styles/components/transactions/transaction-form.css';

const props = defineProps({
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

const emit = defineEmits(['submit', 'cancel']);

const localTransaction = reactive({
  id: null,
  type: 'expense',
  amount: null,
  occurred_on: new Date().toISOString().slice(0, 10),
  category_id: null,
  reference: '',
  notes: '',
});

watch(
  () => props.transaction,
  (value) => {
    Object.assign(localTransaction, {
      id: value?.id ?? null,
      type: value?.type ?? 'expense',
      amount: value?.amount ?? null,
      occurred_on: value?.occurred_on ?? new Date().toISOString().slice(0, 10),
      category_id: value?.category_id ?? value?.category?.id ?? null,
      reference: value?.reference ?? '',
      notes: value?.notes ?? '',
    });
  },
  { immediate: true },
);

const submitLabel = computed(() => (localTransaction.id ? 'Save changes' : 'Save transaction'));

const handleSubmit = () => {
  emit('submit', { ...localTransaction });
};
</script>
