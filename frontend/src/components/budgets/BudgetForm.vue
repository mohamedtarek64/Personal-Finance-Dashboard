<template>
  <form class="budget-form" @submit.prevent="handleSubmit">
    <div class="budget-form__grid">
      <label>
        <span>Name</span>
        <input v-model="localBudget.name" type="text" required />
      </label>

      <label>
        <span>Amount</span>
        <input v-model.number="localBudget.amount" type="number" min="0" step="0.01" required />
      </label>

      <label>
        <span>Category</span>
        <select v-model="localBudget.category_id">
          <option :value="null">Uncategorised</option>
          <option v-for="category in categories" :key="category.id" :value="category.id">
            {{ category.name }}
          </option>
        </select>
      </label>

      <label>
        <span>Alert threshold (%)</span>
        <input v-model.number="localBudget.alert_threshold" type="number" min="0" max="100" />
      </label>

      <label>
        <span>Period start</span>
        <input v-model="localBudget.period_start" type="date" required />
      </label>

      <label>
        <span>Period end</span>
        <input v-model="localBudget.period_end" type="date" required />
      </label>
    </div>

    <label class="budget-form__toggle">
      <input v-model="localBudget.is_active" type="checkbox" />
      <span>Budget is active</span>
    </label>

    <footer class="budget-form__actions">
      <BaseButton type="button" variant="ghost" @click="$emit('cancel')">Cancel</BaseButton>
      <BaseButton type="submit" :loading="submitting">{{ submitLabel }}</BaseButton>
    </footer>
  </form>
</template>

<script setup>
import { computed, reactive, watch } from 'vue';
import BaseButton from '../../components/ui/BaseButton.vue';
import '../../assets/styles/components/budgets/budget-form.css';

const props = defineProps({
  budget: {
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

const localBudget = reactive({
  id: null,
  name: '',
  amount: null,
  category_id: null,
  alert_threshold: 80,
  period_start: '',
  period_end: '',
  is_active: true,
});

watch(
  () => props.budget,
  (value) => {
    Object.assign(localBudget, {
      id: value?.id ?? null,
      name: value?.name ?? '',
      amount: value?.amount ?? null,
      category_id: value?.category_id ?? value?.category?.id ?? null,
      alert_threshold: value?.alert_threshold ?? 80,
      period_start: value?.period_start ?? '',
      period_end: value?.period_end ?? '',
      is_active: value?.is_active ?? true,
    });
  },
  { immediate: true },
);

const submitLabel = computed(() => (localBudget.id ? 'Save changes' : 'Create budget'));

const handleSubmit = () => {
  emit('submit', { ...localBudget });
};
</script>
