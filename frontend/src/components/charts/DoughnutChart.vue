<template>
  <div class="chart-card">
    <header class="chart-card__header" v-if="title || subtitle">
      <h3 v-if="title">{{ title }}</h3>
      <p v-if="subtitle">{{ subtitle }}</p>
    </header>
    <div class="chart-card__canvas">
      <Doughnut :data="chartData" :options="chartOptions" />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { Doughnut } from 'vue-chartjs';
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
  values: {
    type: Array,
    default: () => [],
  },
  colors: {
    type: Array,
    default: () => ['#0ea5e9', '#22c55e', '#f97316', '#facc15', '#6366f1'],
  },
  cutout: {
    type: Number,
    default: 65,
  },
});

const chartData = computed(() => ({
  labels: props.labels,
  datasets: [
    {
      data: props.values,
      backgroundColor: props.colors,
      borderWidth: 0,
      cutout: `${props.cutout}%`,
    },
  ],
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
  },
};
</script>
