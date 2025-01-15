<template>
  <div class="chart-card">
    <header class="chart-card__header" v-if="title || subtitle">
      <h3 v-if="title">{{ title }}</h3>
      <p v-if="subtitle">{{ subtitle }}</p>
    </header>
    <div class="chart-card__canvas">
      <Bar :data="chartData" :options="chartOptions" />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { Bar } from 'vue-chartjs';
import '../../plugins/chartjs';
import '../../assets/styles/components/charts/chart-card.css';

const props = defineProps({
  title: {
    type: String,
    default: '',
  },
  subtitle: {
    type: String,
    default: '',
  },
  labels: {
    type: Array,
    default: () => [],
  },
  datasets: {
    type: Array,
    default: () => [],
  },
});

const chartData = computed(() => ({
  labels: props.labels,
  datasets: props.datasets.map((dataset, index) => ({
    backgroundColor: dataset.backgroundColor ?? defaultColors[index % defaultColors.length],
    borderRadius: 6,
    borderSkipped: false,
    ...dataset,
  })),
}));

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    x: {
      grid: {
        display: false,
      },
    },
    y: {
      ticks: {
        callback: (value) => new Intl.NumberFormat().format(value),
      },
    },
  },
  plugins: {
    legend: {
      position: 'bottom',
      labels: {
        usePointStyle: true,
      },
    },
  },
};

const defaultColors = ['#2563eb', '#38bdf8', '#22c55e', '#f97316', '#facc15'];
</script>
