<template>
  <section class="dashboard-page">
    <header class="dashboard-hero">
      <div class="dashboard-hero__info">
        <p class="dashboard-hero__eyebrow">Overview • {{ todayLabel }}</p>
        <h1 class="dashboard-hero__title">Your command centre for smarter spending</h1>
        <p class="dashboard-hero__description">
          Consolidate balances, track runway, and act quickly on emerging trends without leaving this page.
        </p>
        <div class="dashboard-hero__chips">
          <span class="dashboard-chip">Liquid assets {{ formatAmount(overview.totals.balance) }}</span>
          <span class="dashboard-chip">Monthly burn {{ formatAmount(overview.totals.expenses) }}</span>
          <span class="dashboard-chip">Income pulse {{ formatAmount(overview.totals.income) }}</span>
        </div>
      </div>
      <aside class="dashboard-hero__summary">
        <div class="dashboard-summary__header">
          <h3>Quick snapshot</h3>
          <span class="dashboard-summary__sync">Last synced {{ lastSyncLabel }}</span>
        </div>
        <ul class="dashboard-summary__list">
          <li>
            <span>Active budgets</span>
            <strong>{{ budgets.length }}</strong>
          </li>
          <li>
            <span>Active goals</span>
            <strong>{{ activeGoals.length }}</strong>
          </li>
          <li>
            <span>Net cashflow</span>
            <strong :class="['dashboard-summary__cashflow', netCashflow >= 0 ? 'is-positive' : 'is-negative']">
              {{ formatAmount(netCashflow) }}
            </strong>
          </li>
        </ul>
        <div class="dashboard-summary__actions">
          <BaseButton size="md" @click="goToTransactions">Record transaction</BaseButton>
          <BaseButton size="md" variant="ghost" @click="goToReports">View reports</BaseButton>
        </div>
      </aside>
    </header>

    <BaseAlert v-if="error" variant="danger" title="Unable to load dashboard data">
      {{ error }}
    </BaseAlert>

    <div v-if="loading" class="dashboard-loading">
      <BaseSpinner />
    </div>

    <div v-else class="dashboard-snapshot">
      <div class="dashboard-snapshot__primary">
        <BalanceCard
          :balance="overview.totals.balance"
          :income="overview.totals.income"
          :expenses="overview.totals.expenses"
          :currency="currencyCode"
        />
        <section class="dashboard-snapshot__bar">
          <h2>Budget utilisation</h2>
          <StatCard
            icon="light-bulb"
            label="Utilisation"
            :value="budgetUtilisation"
            :hint="budgetHint"
            variant="warning"
          />
        </section>
      </div>

      <div class="dashboard-snapshot__meta">
        <StatCard
          icon="currency-dollar"
          label="Total Budgets"
          :value="budgets.length"
          :hint="`${formatAmount(overview.budgets.limit)} allocated`"
        />
        <StatCard icon="trophy" label="Active Goals" :value="activeGoals.length" :hint="goalsHint" variant="success" />
        <StatCard icon="document-text" label="Transactions" :value="recentTransactions.length" hint="Last 5 records" />
      </div>
    </div>

    <section class="dashboard-section">
      <header class="dashboard-section__header">
        <div>
          <h2>Performance pulse</h2>
          <p>Visualise inflow versus outflow to project cash runway and spot atypical spending.</p>
        </div>
        <button class="dashboard-section__filter" type="button">Last 90 days</button>
      </header>
      <div class="dashboard-section__grid dashboard-section__grid--split">
        <IncomeChart :trend="overview.trend" />
        <ExpenseChart :trend="overview.trend" />
      </div>
    </section>

    <section class="dashboard-section">
      <header class="dashboard-section__header">
        <div>
          <h2>Spending fabric</h2>
          <p>Understand where each dollar goes and how budgets are performing across categories.</p>
        </div>
      </header>
      <div class="dashboard-section__grid dashboard-section__grid--two">
        <CategoryPieChart :categories="spendingByCategory" />
        <BudgetProgress :budgets="budgets" />
      </div>
    </section>

    <section class="dashboard-section">
      <header class="dashboard-section__header">
        <div>
          <h2>Goals & milestones</h2>
          <p>Celebrate momentum and refocus lagging goals before they drift off course.</p>
        </div>
      </header>
      <GoalsOverview :goals="activeGoals" />
    </section>

    <section class="dashboard-section">
      <header class="dashboard-section__header">
        <div>
          <h2>Recent activity</h2>
          <p>A quick digest of the latest transactions entering your ledger.</p>
        </div>
        <RouterLink class="dashboard-section__link" :to="{ name: 'transactions' }">Open full ledger</RouterLink>
      </header>
      <RecentTransactions :transactions="recentTransactions" />
    </section>
  </section>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';
import { storeToRefs } from 'pinia';
import { RouterLink, useRouter } from 'vue-router';
import '../assets/styles/views/dashboard.css';
import BalanceCard from '../components/dashboard/BalanceCard.vue';
import StatCard from '../components/dashboard/StatCard.vue';
import IncomeChart from '../components/dashboard/IncomeChart.vue';
import ExpenseChart from '../components/dashboard/ExpenseChart.vue';
import CategoryPieChart from '../components/dashboard/CategoryPieChart.vue';
import BudgetProgress from '../components/dashboard/BudgetProgress.vue';
import GoalsOverview from '../components/dashboard/GoalsOverview.vue';
import RecentTransactions from '../components/dashboard/RecentTransactions.vue';
import BaseAlert from '../components/ui/BaseAlert.vue';
import BaseSpinner from '../components/ui/BaseSpinner.vue';
import BaseButton from '../components/ui/BaseButton.vue';
import { useDashboardStore } from '../store/modules/dashboard';
import { useBudgetsStore } from '../store/modules/budgets';
import { useGoalsStore } from '../store/modules/goals';
import { useTransactionsStore } from '../store/modules/transactions';
import { formatCurrency } from '../utils/formatters';
import { ReportService } from '../services/reportService';
import { usePreferences } from '../composables/usePreferences';

const dashboardStore = useDashboardStore();
const budgetsStore = useBudgetsStore();
const goalsStore = useGoalsStore();
const transactionsStore = useTransactionsStore();
const { currency } = usePreferences();
const router = useRouter();

const { overview, loading, error } = storeToRefs(dashboardStore);
const { items: budgets } = storeToRefs(budgetsStore);
const { items: goalItems } = storeToRefs(goalsStore);

const currencyCode = computed(() => currency.value);
const formatAmount = (value) => formatCurrency(value, currencyCode.value);
const todayLabel = computed(() =>
  new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date()),
);
const lastSyncLabel = computed(() =>
  new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: 'numeric' }).format(new Date()),
);

const netCashflow = computed(() => {
  const totals = overview.value?.totals ?? { income: 0, expenses: 0 };
  return totals.income - totals.expenses;
});

const activeGoals = computed(() => goalsStore.activeGoals);
const goalsHint = computed(() => {
  const completedCount = goalsStore.completedGoals.length;
  if (!goalItems.value.length) return 'No goals yet';
  return `${completedCount} completed`;
});

const budgetUtilisation = computed(() => `${overview.value.budgets.utilisation.toFixed(1)}%`);
const budgetHint = computed(
  () => `${formatAmount(overview.value.budgets.used)} of ${formatAmount(overview.value.budgets.limit)} used`,
);

const recentTransactions = computed(() => overview.value.recentTransactions ?? []);

const categoryReport = ref([]);

const spendingByCategory = computed(() => {
  if (categoryReport.value.length) return categoryReport.value;
  return (overview.value.recentTransactions ?? [])
    .filter((transaction) => transaction.type === 'expense')
    .map((transaction) => ({
      label: transaction.category?.name ?? 'Other',
      amount: Math.abs(transaction.amount),
      color: transaction.category?.color,
    }));
});

const goToTransactions = () => {
  router.push({ name: 'transactions' });
};

const goToReports = () => {
  router.push({ name: 'reports' });
};

onMounted(async () => {
  try {
    if (!overview.value.trend.length) {
      await dashboardStore.fetchOverview();
    }
    if (!budgets.value.length) {
      await budgetsStore.fetch();
    }
    if (!goalItems.value.length) {
      await goalsStore.fetch();
    }
    if (!transactionsStore.items.length) {
      await transactionsStore.fetch();
    }

    const categoriesReport = await ReportService.spendingByCategory();
    categoryReport.value = categoriesReport;
  } catch (fetchError) {
    console.error(fetchError);
  }
});
</script>
