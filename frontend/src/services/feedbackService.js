import api from './api';

export const feedbackService = {
  createFeedback: async (feedbackData) => {
    const response = await api.post('/feedback', feedbackData);
    return response.data;
  },

  getAllFeedback: async (page = 1, limit = 10) => {
    const response = await api.get(`/feedback?page=${page}&limit=${limit}`);
    return response.data;
  },

  getFeedbackStats: async () => {
    const response = await api.get('/feedback/stats');
    return response.data;
  }
};
