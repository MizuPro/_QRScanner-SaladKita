import api from './api';

export const batchService = {
  getAll: async (params = {}) => {
    const response = await api.get('/batch', { params });
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/batch/${id}`);
    return response.data;
  },

  create: async (data) => {
    const response = await api.post('/batch', data);
    return response.data;
  },

  updateQC: async (id, data) => {
    const response = await api.put(`/batch/${id}/qc`, data);
    return response.data;
  }
};
