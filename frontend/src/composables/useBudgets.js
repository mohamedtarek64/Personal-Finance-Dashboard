import { computed, onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { useBudgetsStore } from '../store/modules/budgets';

export function useBudgets(options = { immediate: true }) {
  const store = useBudgetsStore();
  const { items, loading, error, filters, meta } = storeToRefs(store);

  const activeBudgets = computed(() => items.value.filter((budget) => budget.is_active));
  const upcomingBudgets = computed(() => items.value.filter((budget) => !budget.is_active));

  const loadBudgets = (params = {}) => store.fetch(params);
  const createBudget = (payload) => store.create(payload);
  const updateBudget = (id, payload) => store.update(id, payload);
  const deleteBudget = (id) => store.remove(id);

  const setFilters = (newFilters) => store.setFilters(newFilters);
  const resetFilters = () => store.resetFilters();

  if (options.immediate) {
    onMounted(() => {
      if (!store.hasItems) {
        loadBudgets();
      }
    });
  }

  return {
    items,
    loading,
    error,
    filters,
    meta,
    activeBudgets,
    upcomingBudgets,
    loadBudgets,
    createBudget,
    updateBudget,
    deleteBudget,
    setFilters,
    resetFilters,
  };
}
