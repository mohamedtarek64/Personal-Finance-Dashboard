<template>
  <BaseCard title="Income Trend">
    <div class="chart-container">
      <Line v-if="chartData" :data="chartData" :options="chartOptions" />
      <p v-else class="text-muted">More data needed to plot income trends.</p>
    </div>
  </BaseCard>
</template>

<script setup>
import { computed } from 'vue';
import { Line } from 'vue-chartjs';
import BaseCard from '../ui/BaseCard.vue';
import { useCharts } from '../../composables/useCharts';

const props = defineProps({
  trend: {
    type: Array,
    default: () => [],
  },
});

const { incomeExpenseTrend } = useCharts();

const chartData = computed(() => {
  if (!props.trend.length) return null;
  const data = incomeExpenseTrend(props.trend);
  return {
    labels: data.labels,
    datasets: [data.datasets[0]],
  };
});

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    y: {
      beginAtZero: true,
    },
  },
  plugins: {
    legend: {
      display: false,
    },
  },
};
</script>
