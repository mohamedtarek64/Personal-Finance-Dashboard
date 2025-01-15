import { apiClient } from './api';

const normalisePaginated = (response) => {
  const { data, meta, links } = response.data;
  return {
    items: data,
    meta,
    links,
  };
};

export const GoalService = {
  async list(params = {}) {
    const response = await apiClient.get('/goals', { params });
    return normalisePaginated(response);
  },

  async find(id) {
    const response = await apiClient.get(`/goals/${id}`);
    return response.data?.data ?? response.data;
  },

  async create(payload) {
    const response = await apiClient.post('/goals', payload);
    return response.data?.data ?? response.data;
  },

  async update(id, payload) {
    const response = await apiClient.put(`/goals/${id}`, payload);
    return response.data?.data ?? response.data;
  },

  async remove(id) {
    await apiClient.delete(`/goals/${id}`);
    return true;
  },
};
