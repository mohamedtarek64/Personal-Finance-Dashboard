<template>
  <section class="reports-page">
    <header class="reports-hero">
      <div>
        <h1>Insightful summaries on demand</h1>
        <p>Choose a period, explore category trends, and export polished snapshots for your stakeholders.</p>
      </div>
      <div class="reports-hero__controls">
        <label>
          <span>Reporting month</span>
          <input v-model="month" type="month" @change="loadReport" />
        </label>
        <BaseButton class="reports-hero__export" type="button" :loading="exporting" @click="exportReport">
          Export monthly summary
        </BaseButton>
      </div>
    </header>

    <BaseAlert v-if="error" variant="danger" title="Report error">
      {{ error }}
    </BaseAlert>

    <div class="reports-grid">
      <section class="reports-card reports-card--chart">
        <header>
          <h2>Spending composition</h2>
          <p>A visual breakdown of expense distribution across categories.</p>
        </header>
        <CategoryPieChart :categories="spendingData" />
      </section>

      <section class="reports-card reports-card--summary">
        <header>
          <h2>Category summary</h2>
          <p v-if="!spendingData.length">No spending recorded for this period.</p>
        </header>
        <ul v-if="spendingData.length" class="reports-summary">
          <li v-for="item in spendingData" :key="item.categoryId">
            <span>{{ item.label }}</span>
            <strong>{{ formatCurrency(item.amount) }}</strong>
          </li>
        </ul>
        <footer>
          <span>Total outflow</span>
          <strong>{{ formatCurrency(totalSpent) }}</strong>
        </footer>
      </section>
    </div>

    <section class="reports-callout">
      <div>
        <h3>Need deeper insights?</h3>
        <p>Upgrade to detailed reports with variance analysis, cohort trends, and predictive cashflow models.</p>
      </div>
      <BaseButton type="button" variant="ghost">Explore premium analytics</BaseButton>
    </section>
  </section>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';
import BaseAlert from '../components/ui/BaseAlert.vue';
import BaseButton from '../components/ui/BaseButton.vue';
import CategoryPieChart from '../components/dashboard/CategoryPieChart.vue';
import { ReportService } from '../services/reportService';
import { formatCurrency } from '../utils/formatters';
import { useNotifications } from '../composables/useNotifications';
import '../assets/styles/views/reports.css';

const spendingData = ref([]);
const error = ref(null);
const month = ref(new Date().toISOString().slice(0, 7));
const exporting = ref(false);
const { notify } = useNotifications();

const monthRange = computed(() => {
  const [year, monthIndex] = month.value.split('-').map(Number);
  const lastDay = new Date(year, monthIndex, 0).getDate();
  const end = `${month.value}-${String(lastDay).padStart(2, '0')}`;
  return {
    from: `${month.value}-01`,
    to: end,
  };
});

const totalSpent = computed(() =>
  spendingData.value.reduce((sum, category) => sum + Number(category.amount ?? 0), 0),
);

const loadReport = async () => {
  error.value = null;
  try {
    spendingData.value = await ReportService.spendingByCategory({
      date_from: monthRange.value.from,
      date_to: monthRange.value.to,
    });
  } catch (fetchError) {
    spendingData.value = [];
    error.value = fetchError?.response?.data?.message ?? fetchError.message ?? 'Unable to load report data';
  }
};

const exportReport = async () => {
  exporting.value = true;
  try {
    const payload = await ReportService.exportMonthlyReport({
      date_from: monthRange.value.from,
      date_to: monthRange.value.to,
    });
    notify({
      message: 'Report prepared',
      description: `Generated ${new Date(payload.generatedAt).toLocaleString()}`,
      variant: 'success',
    });
  } catch (exportError) {
    notify({
      message: 'Export failed',
      description: exportError?.response?.data?.message ?? exportError.message,
      variant: 'danger',
    });
  } finally {
    exporting.value = false;
  }
};

onMounted(loadReport);
</script>
