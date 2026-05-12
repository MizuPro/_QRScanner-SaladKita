import api from './api';

export const loyaltyService = {
  getSummary: async (customerId) => {
    const response = await api.get('/loyalty/summary', {
      params: customerId ? { customerId } : undefined,
    });
    return response.data;
  },

  getRewards: async () => {
    const response = await api.get('/loyalty/rewards');
    return response.data;
  },
};
