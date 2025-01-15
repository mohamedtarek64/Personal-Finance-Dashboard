import { defineStore } from 'pinia';
import { StatisticsService } from '../../services/statisticsService';

export const useDashboardStore = defineStore('dashboard', {
  state: () => ({
    overview: {
      totals: {
        income: 0,
        expenses: 0,
        balance: 0,
      },
      budgets: {
        limit: 0,
        used: 0,
        utilisation: 0,
      },
      trend: [],
      recentTransactions: [],
    },
    loading: false,
    error: null,
  }),
  getters: {
    hasTrend: (state) => state.overview.trend.length > 0,
  },
  actions: {
    async fetchOverview() {
      this.loading = true;
      this.error = null;
      try {
        this.overview = await StatisticsService.fetchOverview();
      } catch (error) {
        this.error = error?.response?.data?.message ?? error.message ?? 'Failed to load dashboard data';
        throw error;
      } finally {
        this.loading = false;
      }
    },
  },
});
