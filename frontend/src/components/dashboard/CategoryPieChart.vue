<template>
  <BaseCard title="Spending by Category">
    <div class="chart-container">
      <Pie v-if="chartData" :data="chartData" :options="chartOptions" />
      <p v-else class="text-muted">Add transactions to see category breakdown.</p>
    </div>
  </BaseCard>
</template>

<script setup>
import { computed } from 'vue';
import { Pie } from 'vue-chartjs';
import BaseCard from '../ui/BaseCard.vue';
import { useCharts } from '../../composables/useCharts';

const props = defineProps({
  categories: {
    type: Array,
    default: () => [],
  },
});

const { categoryBreakdown } = useCharts();

const chartData = computed(() => {
  if (!props.categories.length) return null;
  const total = props.categories.reduce((sum, category) => sum + Number(category.amount ?? 0), 0);
  if (!total) return null;
  return categoryBreakdown(props.categories);
});

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom',
      labels: {
        usePointStyle: true,
      },
    },
  },
};
</script>
