import { computed, onMounted, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { useTransactionsStore } from '../store/modules/transactions';

export function useTransactions(options = { immediate: true }) {
  const store = useTransactionsStore();
  const { items, loading, error, filters, meta } = storeToRefs(store);

  const incomeTotal = computed(() => store.totalIncome);
  const expenseTotal = computed(() => store.totalExpenses);
  const balance = computed(() => incomeTotal.value - expenseTotal.value);

  const loadTransactions = (params = {}) => store.fetch(params);
  const createTransaction = (payload) => store.create(payload);
  const updateTransaction = (id, payload) => store.update(id, payload);
  const deleteTransaction = (id) => store.remove(id);

  const setFilters = (newFilters) => store.setFilters(newFilters);
  const resetFilters = () => store.resetFilters();

  if (options.immediate) {
    onMounted(() => {
      if (!store.hasItems) {
        loadTransactions();
      }
    });
  }

  watch(
    filters,
    () => {
      if (options.immediate) {
        loadTransactions();
      }
    },
    { deep: true },
  );

  return {
    items,
    loading,
    error,
    filters,
    meta,
    incomeTotal,
    expenseTotal,
    balance,
    loadTransactions,
    createTransaction,
    updateTransaction,
    deleteTransaction,
    setFilters,
    resetFilters,
  };
}
