import { reactive } from 'vue';

export function useFilters(initialValues = {}) {
  const filters = reactive({ ...initialValues });

  const setFilter = (key, value) => {
    filters[key] = value;
  };

  const resetFilters = () => {
    Object.keys(filters).forEach((key) => {
      filters[key] = initialValues[key] ?? null;
    });
  };

  return {
    filters,
    setFilter,
    resetFilters,
  };
}
