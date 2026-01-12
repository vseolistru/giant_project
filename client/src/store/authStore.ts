// src/store/authStore.ts
import { create } from 'zustand';

interface AuthState {
  userId: string | null;
  isAuthenticated: boolean;
  userRole: 'admin' | 'customer' | null;
  login: (userId: string, role: 'admin' | 'customer') => void;
  logout: () => void;
}


export const useAuthStore = create<AuthState>()((set) => ({
  userId: null,
  isAuthenticated: false,
  userRole: null,
  login: (userId, role) =>
    set({ userId, isAuthenticated: true, userRole: role }),
  logout: () => set({ userId: null, isAuthenticated: false, userRole: null }),
}));