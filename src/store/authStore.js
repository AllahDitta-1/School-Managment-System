// src/store/authStore.js
import { create } from 'zustand';

const stored = localStorage.getItem('auth');
const initial = stored ? JSON.parse(stored) : { user: null, token: null };

const useAuthStore = create((set) => ({
  user: initial.user,
  token: initial.token,
  isAuthenticated: !!initial.token,

  login: (user, token) => {
    const data = { user, token };
    localStorage.setItem('auth', JSON.stringify(data));
    set({ user, token, isAuthenticated: true });
  },

  logout: () => {
    localStorage.removeItem('auth');
    set({ user: null, token: null, isAuthenticated: false });
  },
}));

// ⬇⬇⬇ This is important
export default useAuthStore;