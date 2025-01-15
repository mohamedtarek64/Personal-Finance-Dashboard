<template>
  <BaseCard title="Expense Trend">
    <div class="chart-container">
      <Bar v-if="chartData" :data="chartData" :options="chartOptions" />
      <p v-else class="text-muted">Record more expenses to populate this chart.</p>
    </div>
  </BaseCard>
</template>

<script setup>
import { computed } from 'vue';
import { Bar } from 'vue-chartjs';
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
    datasets: [
      {
        ...data.datasets[1],
        backgroundColor: 'rgba(239, 68, 68, 0.22)',
        borderWidth: 0,
      },
    ],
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
