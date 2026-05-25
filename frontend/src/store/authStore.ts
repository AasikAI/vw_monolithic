import { create } from 'zustand';

interface AuthState {
  token: string | null;
  user: { id: string; name: string; email: string; role: string } | null;
  loading: boolean;
  setUser: (user: AuthState['user'], token: string) => void;
  logout: () => void;
}

const storedToken = localStorage.getItem('vh_token');
const storedUser = localStorage.getItem('vh_user');

export const useAuthStore = create<AuthState>((set) => ({
  token: storedToken,
  user: storedUser ? JSON.parse(storedUser) : null,
  loading: false,
  setUser: (user, token) => {
    localStorage.setItem('vh_token', token);
    localStorage.setItem('vh_user', JSON.stringify(user));
    set({ user, token });
  },
  logout: () => {
    localStorage.removeItem('vh_token');
    localStorage.removeItem('vh_user');
    set({ token: null, user: null });
  },
}));
