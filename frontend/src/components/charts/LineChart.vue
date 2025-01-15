<template>
  <div class="chart-card">
    <header class="chart-card__header" v-if="title || subtitle">
      <h3 v-if="title">{{ title }}</h3>
      <p v-if="subtitle">{{ subtitle }}</p>
    </header>
    <div class="chart-card__canvas">
      <Line :data="chartData" :options="chartOptions" />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { Line } from 'vue-chartjs';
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
    borderColor: dataset.borderColor ?? defaultColors[index % defaultColors.length],
    backgroundColor: dataset.backgroundColor ?? `rgba(37, 99, 235, 0.12)`,
    tension: 0.35,
    pointRadius: 4,
    pointBackgroundColor: dataset.borderColor ?? defaultColors[index % defaultColors.length],
    fill: true,
    ...dataset,
  })),
}));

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
    tooltip: {
      callbacks: {
        label: (context) => new Intl.NumberFormat().format(context.parsed.y),
      },
    },
  },
  scales: {
    y: {
      ticks: {
        callback: (value) => new Intl.NumberFormat().format(value),
      },
    },
  },
};

const defaultColors = ['#2563eb', '#22c55e', '#f97316', '#38bdf8'];
</script>
