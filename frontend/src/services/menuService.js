import api from './api';

export const menuService = {
  getAll: async (params = {}) => {
    const response = await api.get('/menu', { params });
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/menu/${id}`);
    return response.data;
  },

  create: async (formData) => {
    // Note: formData is expected to be a FormData object if there is an image
    const response = await api.post('/menu', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  },

  update: async (id, formData) => {
    const response = await api.put(`/menu/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/menu/${id}`);
    return response.data;
  },

  manageKomposisi: async (id, komposisiData) => {
    const response = await api.post(`/menu/${id}/komposisi`, { komposisi: komposisiData });
    return response.data;
  }
};
