<template>
  <section class="transaction-filters">
    <label>
      <span>Type</span>
      <select v-model="localFilters.type" @change="emitFilters">
        <option value="">All</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
    </label>

    <label>
      <span>Category</span>
      <select v-model="localFilters.category_id" @change="emitFilters">
        <option value="">All</option>
        <option v-for="category in categories" :key="category.id" :value="category.id">
          {{ category.name }}
        </option>
      </select>
    </label>

    <label>
      <span>From</span>
      <input v-model="localFilters.date_from" type="date" @change="emitFilters" />
    </label>

    <label>
      <span>To</span>
      <input v-model="localFilters.date_to" type="date" @change="emitFilters" />
    </label>

    <label>
      <span>Search</span>
      <input
        v-model="localFilters.search"
        type="search"
        placeholder="Reference or notes"
        @keyup.enter="emitFilters"
      />
    </label>

    <div class="transaction-filters__actions">
      <BaseButton variant="ghost" @click="handleReset">Reset</BaseButton>
      <BaseButton @click="$emit('create')">Add transaction</BaseButton>
    </div>
  </section>
</template>

<script setup>
import { reactive, watch } from 'vue';
import BaseButton from '../../components/ui/BaseButton.vue';
import '../../assets/styles/components/transactions/transaction-filters.css';

const props = defineProps({
  filters: {
    type: Object,
    default: () => ({}),
  },
  categories: {
    type: Array,
    default: () => [],
  },
});

const emit = defineEmits(['update:filters', 'reset', 'create']);

const localFilters = reactive({
  type: '',
  category_id: '',
  date_from: '',
  date_to: '',
  search: '',
});

watch(
  () => props.filters,
  (value) => Object.assign(localFilters, value ?? {}),
  { immediate: true },
);

const emitFilters = () => {
  emit('update:filters', { ...localFilters });
};

const handleReset = () => {
  Object.assign(localFilters, {
    type: '',
    category_id: '',
    date_from: '',
    date_to: '',
    search: '',
  });
  emit('reset');
};
</script>
