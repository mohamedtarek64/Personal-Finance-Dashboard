import { apiClient } from './api';

const normalisePaginated = (response) => {
  const { data, meta, links } = response.data;
  return {
    items: data,
    meta,
    links,
  };
};

export const TransactionService = {
  async list(params = {}) {
    const response = await apiClient.get('/transactions', { params });
    return normalisePaginated(response);
  },

  async find(id) {
    const response = await apiClient.get(`/transactions/${id}`);
    return response.data?.data ?? response.data;
  },

  async create(payload) {
    const response = await apiClient.post('/transactions', payload);
    return response.data?.data ?? response.data;
  },

  async update(id, payload) {
    const response = await apiClient.put(`/transactions/${id}`, payload);
    return response.data?.data ?? response.data;
  },

  async remove(id) {
    await apiClient.delete(`/transactions/${id}`);
    return true;
  },
};
