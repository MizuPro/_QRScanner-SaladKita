import api from './api';

export const lokasiService = {
  getLokasiAktif: async () => {
    const response = await api.get('/lokasi');
    return response.data;
  },

  getAllLokasi: async () => {
    const response = await api.get('/lokasi/all');
    return response.data;
  },

  createLokasi: async (lokasiData) => {
    const response = await api.post('/lokasi', lokasiData);
    return response.data;
  },

  updateLokasi: async (id, lokasiData) => {
    const response = await api.put(`/lokasi/${id}`, lokasiData);
    return response.data;
  },

  deleteLokasi: async (id) => {
    const response = await api.delete(`/lokasi/${id}`);
    return response.data;
  }
};
