import { apiClient } from './api';

export const CategoryService = {
  async list(params = {}) {
    const response = await apiClient.get('/categories', { params });
    return response.data?.data ?? response.data;
  },

  async create(payload) {
    const response = await apiClient.post('/categories', payload);
    return response.data?.data ?? response.data;
  },

  async update(id, payload) {
    const response = await apiClient.put(`/categories/${id}`, payload);
    return response.data?.data ?? response.data;
  },

  async remove(id) {
    await apiClient.delete(`/categories/${id}`);
    return true;
  },
};
