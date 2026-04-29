import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      // Set user data after successful login
      setCredentials: (user, token) => {
        set({ user, token, isAuthenticated: true });
      },

      // Logout and clear state
      logout: () => {
        set({ user: null, token: null, isAuthenticated: false });
      },
    }),
    {
      name: 'auth-storage', // name of item in localStorage
    }
  )
);

export default useAuthStore;
