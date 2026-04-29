import api from './api';

export const scanService = {
  scanQR: async (kode_qr) => {
    // We use standard axios without auth header if possible, or just let it pass
    const response = await api.get(`/scan/${kode_qr}`);
    return response.data;
  }
};
