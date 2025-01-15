import { apiClient } from './api';

const normaliseResponse = (response) => {
  const { data, meta, links } = response.data;
  return {
    items: data,
    meta,
    links,
  };
};

export const BudgetService = {
  async list(params = {}) {
    const response = await apiClient.get('/budgets', { params });
    return normaliseResponse(response);
  },

  async find(id) {
    const response = await apiClient.get(`/budgets/${id}`);
    return response.data?.data ?? response.data;
  },

  async create(payload) {
    const response = await apiClient.post('/budgets', payload);
    return response.data?.data ?? response.data;
  },

  async update(id, payload) {
    const response = await apiClient.put(`/budgets/${id}`, payload);
    return response.data?.data ?? response.data;
  },

  async remove(id) {
    await apiClient.delete(`/budgets/${id}`);
    return true;
  },
};
