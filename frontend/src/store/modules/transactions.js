import { defineStore } from 'pinia';
import { TransactionService } from '../../services/transactionService';
import { useNotificationsStore } from './notifications';

const initialFilters = () => ({
  type: null,
  category_id: null,
  date_from: null,
  date_to: null,
  search: '',
});

export const useTransactionsStore = defineStore('transactions', {
  state: () => ({
    items: [],
    meta: null,
    links: null,
    selected: null,
    loading: false,
    error: null,
    filters: initialFilters(),
    submitting: false,
  }),
  getters: {
    hasItems: (state) => state.items.length > 0,
    totalIncome: (state) =>
      state.items
        .filter((transaction) => transaction.type === 'income')
        .reduce((sum, transaction) => sum + Number(transaction.amount ?? 0), 0),
    totalExpenses: (state) =>
      state.items
        .filter((transaction) => transaction.type === 'expense')
        .reduce((sum, transaction) => sum + Number(transaction.amount ?? 0), 0),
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

        const response = await TransactionService.list(query);
        this.items = response.items ?? [];
        this.meta = response.meta ?? null;
        this.links = response.links ?? null;
      } catch (error) {
        this.error = error?.response?.data?.message ?? error.message ?? 'Failed to load transactions';
        throw error;
      } finally {
        this.loading = false;
      }
    },
    async create(payload) {
      this.submitting = true;
      this.error = null;

      try {
        const transaction = await TransactionService.create(payload);
        this.items = [transaction, ...this.items];
        const notifications = useNotificationsStore();
        notifications.push({
          message: 'Transaction added successfully',
          variant: 'success',
        });

        return transaction;
      } catch (error) {
        this.error = error?.response?.data?.message ?? error.message ?? 'Failed to add transaction';
        throw error;
      } finally {
        this.submitting = false;
      }
    },
    async update(id, payload) {
      this.submitting = true;
      this.error = null;

      try {
        const transaction = await TransactionService.update(id, payload);
        this.items = this.items.map((item) => (item.id === id ? transaction : item));
        const notifications = useNotificationsStore();
        notifications.push({
          message: 'Transaction updated',
          variant: 'success',
        });
        return transaction;
      } catch (error) {
        this.error = error?.response?.data?.message ?? error.message ?? 'Failed to update transaction';
        throw error;
      } finally {
        this.submitting = false;
      }
    },
    async remove(id) {
      this.submitting = true;
      this.error = null;

      try {
        await TransactionService.remove(id);
        this.items = this.items.filter((item) => item.id !== id);
        const notifications = useNotificationsStore();
        notifications.push({
          message: 'Transaction deleted',
          variant: 'success',
        });
      } catch (error) {
        this.error = error?.response?.data?.message ?? error.message ?? 'Failed to delete transaction';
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
    select(transaction) {
      this.selected = transaction;
    },
    deselect() {
      this.selected = null;
    },
  },
});
