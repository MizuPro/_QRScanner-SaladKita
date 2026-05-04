import api from './api';

export const loyaltyService = {
  getSummary: async () => {
    const response = await api.get('/loyalty/summary');
    return response.data;
  },

  getRewards: async () => {
    const response = await api.get('/loyalty/rewards');
    return response.data;
  },
};

