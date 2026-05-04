import api from './api';

export const bahanBakuService = {
  getAll: async (params = {}) => {
    const response = await api.get('/bahan', { params });
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/bahan/${id}`);
    return response.data;
  },

  create: async (data) => {
    const response = await api.post('/bahan', data);
    return response.data;
  },

  update: async (id, data) => {
    const response = await api.put(`/bahan/${id}`, data);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/bahan/${id}`);
    return response.data;
  }
};
