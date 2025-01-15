<template>
  <nav class="base-pagination" role="navigation" aria-label="Pagination" v-if="totalPages > 1">
    <button
      class="base-pagination__nav"
      type="button"
      :disabled="!canGoPrev"
      @click="$emit('change', currentPage - 1)"
    >
      Previous
    </button>

    <button
      v-for="page in pages"
      :key="page"
      class="base-pagination__page"
      type="button"
      :class="{ 'is-active': page === currentPage }"
      @click="$emit('change', page)"
    >
      {{ page }}
    </button>

    <button
      class="base-pagination__nav"
      type="button"
      :disabled="!canGoNext"
      @click="$emit('change', currentPage + 1)"
    >
      Next
    </button>
  </nav>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  currentPage: {
    type: Number,
    default: 1,
  },
  totalPages: {
    type: Number,
    default: 1,
  },
  window: {
    type: Number,
    default: 3,
  },
  canGoPrev: {
    type: Boolean,
    default: true,
  },
  canGoNext: {
    type: Boolean,
    default: true,
  },
});

defineEmits(['change']);

const pages = computed(() => {
  const pagesArray = [];
  const start = Math.max(1, props.currentPage - props.window);
  const end = Math.min(props.totalPages, props.currentPage + props.window);

  for (let page = start; page <= end; page += 1) {
    pagesArray.push(page);
  }

  return pagesArray;
});
</script>
