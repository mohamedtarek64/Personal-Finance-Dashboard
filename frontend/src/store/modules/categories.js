import { defineStore } from 'pinia';
import { CategoryService } from '../../services/categoryService';
import { useNotificationsStore } from './notifications';

export const useCategoriesStore = defineStore('categories', {
  state: () => ({
    items: [],
    loading: false,
    submitting: false,
    error: null,
  }),
  getters: {
    incomeCategories: (state) => state.items.filter((category) => category.type === 'income'),
    expenseCategories: (state) => state.items.filter((category) => category.type === 'expense'),
  },
  actions: {
    async fetch() {
      this.loading = true;
      this.error = null;
      try {
        const categories = await CategoryService.list();
        this.items = categories;
      } catch (error) {
        this.error = error?.response?.data?.message ?? error.message ?? 'Failed to load categories';
        throw error;
      } finally {
        this.loading = false;
      }
    },
    async create(payload) {
      this.submitting = true;
      this.error = null;
      try {
        const category = await CategoryService.create(payload);
        this.items = [category, ...this.items];
        useNotificationsStore().push({
          message: 'Category created successfully',
          variant: 'success',
        });
        return category;
      } catch (error) {
        this.error = error?.response?.data?.message ?? error.message ?? 'Failed to create category';
        throw error;
      } finally {
        this.submitting = false;
      }
    },
    async update(id, payload) {
      this.submitting = true;
      this.error = null;
      try {
        const category = await CategoryService.update(id, payload);
        this.items = this.items.map((item) => (item.id === id ? category : item));
        useNotificationsStore().push({
          message: 'Category updated successfully',
          variant: 'success',
        });
        return category;
      } catch (error) {
        this.error = error?.response?.data?.message ?? error.message ?? 'Failed to update category';
        throw error;
      } finally {
        this.submitting = false;
      }
    },
    async remove(id) {
      this.submitting = true;
      this.error = null;
      try {
        await CategoryService.remove(id);
        this.items = this.items.filter((item) => item.id !== id);
        useNotificationsStore().push({
          message: 'Category deleted',
          variant: 'success',
        });
      } catch (error) {
        this.error = error?.response?.data?.message ?? error.message ?? 'Failed to delete category';
        throw error;
      } finally {
        this.submitting = false;
      }
    },
  },
});
