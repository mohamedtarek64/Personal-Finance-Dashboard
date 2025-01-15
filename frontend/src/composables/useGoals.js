import { computed, onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { useGoalsStore } from '../store/modules/goals';

export function useGoals(options = { immediate: true }) {
  const store = useGoalsStore();
  const { items, loading, error, meta } = storeToRefs(store);

  const activeGoals = computed(() => store.activeGoals);
  const completedGoals = computed(() => store.completedGoals);

  const loadGoals = (params = {}) => store.fetch(params);
  const createGoal = (payload) => store.create(payload);
  const updateGoal = (id, payload) => store.update(id, payload);
  const deleteGoal = (id) => store.remove(id);

  if (options.immediate) {
    onMounted(() => {
      if (!items.value.length) {
        loadGoals();
      }
    });
  }

  return {
    items,
    loading,
    error,
    meta,
    activeGoals,
    completedGoals,
    loadGoals,
    createGoal,
    updateGoal,
    deleteGoal,
  };
}
