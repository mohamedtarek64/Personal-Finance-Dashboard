import { computed, onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { useCategoriesStore } from '../store/modules/categories';

export function useCategories(options = { immediate: true }) {
  const store = useCategoriesStore();
  const { items, loading, error } = storeToRefs(store);
  const incomeCategories = computed(() => store.incomeCategories);
  const expenseCategories = computed(() => store.expenseCategories);

  const loadCategories = () => store.fetch();
  const createCategory = (payload) => store.create(payload);
  const updateCategory = (id, payload) => store.update(id, payload);
  const deleteCategory = (id) => store.remove(id);

  if (options.immediate) {
    onMounted(() => {
      if (!store.items.length) {
        loadCategories();
      }
    });
  }

  return {
    items,
    loading,
    error,
    incomeCategories,
    expenseCategories,
    loadCategories,
    createCategory,
    updateCategory,
    deleteCategory,
  };
}
