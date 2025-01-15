import { defineStore } from 'pinia';
import { BudgetService } from '../../services/budgetService';
import { useNotificationsStore } from './notifications';

const initialFilters = () => ({
  category_id: null,
  is_active: null,
  period_start: null,
  period_end: null,
});

export const useBudgetsStore = defineStore('budgets', {
  state: () => ({
    items: [],
    meta: null,
    links: null,
    loading: false,
    submitting: false,
    error: null,
    filters: initialFilters(),
  }),
  getters: {
    hasItems: (state) => state.items.length > 0,
  },
  actions: {
    async fetch(params = {}) {
      this.loading = true;
      this.error = null;
      try {
        const query = {
          ...this.filters,
          ...params,
        };
        Object.keys(query).forEach((key) => {
          if (query[key] === null || query[key] === '' || query[key] === undefined) {
            delete query[key];
          }
        });

        const response = await BudgetService.list(query);
        this.items = response.items ?? [];
        this.meta = response.meta ?? null;
        this.links = response.links ?? null;
      } catch (error) {
        this.error = error?.response?.data?.message ?? error.message ?? 'Failed to load budgets';
        throw error;
      } finally {
        this.loading = false;
      }
    },
    async create(payload) {
      this.submitting = true;
      this.error = null;
      try {
        const budget = await BudgetService.create(payload);
        this.items = [budget, ...this.items];
        useNotificationsStore().push({
          message: 'Budget created successfully',
          variant: 'success',
        });
        return budget;
      } catch (error) {
        this.error = error?.response?.data?.message ?? error.message ?? 'Failed to create budget';
        throw error;
      } finally {
        this.submitting = false;
      }
    },
    async update(id, payload) {
      this.submitting = true;
      this.error = null;
      try {
        const budget = await BudgetService.update(id, payload);
        this.items = this.items.map((item) => (item.id === id ? budget : item));
        useNotificationsStore().push({
          message: 'Budget updated successfully',
          variant: 'success',
        });
        return budget;
      } catch (error) {
        this.error = error?.response?.data?.message ?? error.message ?? 'Failed to update budget';
        throw error;
      } finally {
        this.submitting = false;
      }
    },
    async remove(id) {
      this.submitting = true;
      this.error = null;
      try {
        await BudgetService.remove(id);
        this.items = this.items.filter((item) => item.id !== id);
        useNotificationsStore().push({
          message: 'Budget deleted',
          variant: 'success',
        });
      } catch (error) {
        this.error = error?.response?.data?.message ?? error.message ?? 'Failed to delete budget';
        throw error;
      } finally {
        this.submitting = false;
      }
    },
    setFilters(filters) {
      this.filters = {
        ...this.filters,
        ...filters,
      };
    },
    resetFilters() {
      this.filters = initialFilters();
    },
  },
});
