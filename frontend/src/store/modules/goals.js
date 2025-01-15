import { defineStore } from 'pinia';
import { GoalService } from '../../services/goalService';
import { useNotificationsStore } from './notifications';

export const useGoalsStore = defineStore('goals', {
  state: () => ({
    items: [],
    meta: null,
    links: null,
    loading: false,
    submitting: false,
    error: null,
  }),
  getters: {
    activeGoals: (state) => state.items.filter((goal) => goal.status !== 'completed'),
    completedGoals: (state) => state.items.filter((goal) => goal.status === 'completed'),
  },
  actions: {
    async fetch(params = {}) {
      this.loading = true;
      this.error = null;
      try {
        const query = { ...params };
        Object.keys(query).forEach((key) => {
          if (query[key] === null || query[key] === '' || query[key] === undefined) {
            delete query[key];
          }
        });
        const response = await GoalService.list(query);
        this.items = response.items ?? [];
        this.meta = response.meta ?? null;
        this.links = response.links ?? null;
      } catch (error) {
        this.error = error?.response?.data?.message ?? error.message ?? 'Failed to load goals';
        throw error;
      } finally {
        this.loading = false;
      }
    },
    async create(payload) {
      this.submitting = true;
      this.error = null;
      try {
        const goal = await GoalService.create(payload);
        this.items = [goal, ...this.items];
        useNotificationsStore().push({
          message: 'Goal created successfully',
          variant: 'success',
        });
        return goal;
      } catch (error) {
        this.error = error?.response?.data?.message ?? error.message ?? 'Failed to create goal';
        throw error;
      } finally {
        this.submitting = false;
      }
    },
    async update(id, payload) {
      this.submitting = true;
      this.error = null;
      try {
        const goal = await GoalService.update(id, payload);
        this.items = this.items.map((item) => (item.id === id ? goal : item));
        useNotificationsStore().push({
          message: 'Goal updated successfully',
          variant: 'success',
        });
        return goal;
      } catch (error) {
        this.error = error?.response?.data?.message ?? error.message ?? 'Failed to update goal';
        throw error;
      } finally {
        this.submitting = false;
      }
    },
    async remove(id) {
      this.submitting = true;
      this.error = null;
      try {
        await GoalService.remove(id);
        this.items = this.items.filter((item) => item.id !== id);
        useNotificationsStore().push({
          message: 'Goal deleted',
          variant: 'success',
        });
      } catch (error) {
        this.error = error?.response?.data?.message ?? error.message ?? 'Failed to delete goal';
        throw error;
      } finally {
        this.submitting = false;
      }
    },
  },
});
