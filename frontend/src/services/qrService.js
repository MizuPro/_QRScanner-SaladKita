import api from './api';

export const qrService = {
  generate: async (id_batch) => {
    const response = await api.post('/qr/generate', { id_batch });
    return response.data;
  },

  getByBatch: async (id_batch) => {
    const response = await api.get(`/qr/batch/${id_batch}`);
    return response.data;
  },

  updateStatus: async (id, status_qr) => {
    const response = await api.put(`/qr/${id}/status`, { status_qr });
    return response.data;
  }
};
