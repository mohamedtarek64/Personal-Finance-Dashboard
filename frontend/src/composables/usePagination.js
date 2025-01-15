import { computed } from 'vue';

export function usePagination(metaRef, onChange) {
  const currentPage = computed(() => metaRef.value?.current_page ?? 1);
  const totalPages = computed(() => metaRef.value?.last_page ?? 1);
  const perPage = computed(() => metaRef.value?.per_page ?? metaRef.value?.perPage ?? 15);
  const totalItems = computed(() => metaRef.value?.total ?? 0);

  const canGoPrev = computed(() => currentPage.value > 1);
  const canGoNext = computed(() => currentPage.value < totalPages.value);

  const goToPage = async (page) => {
    if (page < 1 || page > totalPages.value) return;
    if (typeof onChange === 'function') {
      await onChange(page);
    }
  };

  const goToNext = () => goToPage(currentPage.value + 1);
  const goToPrev = () => goToPage(currentPage.value - 1);

  return {
    currentPage,
    totalPages,
    perPage,
    totalItems,
    canGoPrev,
    canGoNext,
    goToPage,
    goToNext,
    goToPrev,
  };
}
