import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useAuthStore = defineStore('auth', () => {
  const user = ref<{ id: string; name: string; role: string } | null>(null);
  const token = ref<string | null>(null);

  const isAuthenticated = computed(() => !!token.value);
  const isAdmin = computed(() => user.value?.role === 'admin');

  const login = (username: string, password: string) => {
    // Mock login - in real app, call API
    if (username === 'admin' && password === 'admin') {
      user.value = { id: '1', name: 'Admin User', role: 'admin' };
      token.value = 'mock-token-123';
    } else if (username === 'user' && password === 'user') {
      user.value = { id: '2', name: 'Regular User', role: 'user' };
      token.value = 'mock-token-456';
    }
  };

  const logout = () => {
    user.value = null;
    token.value = null;
  };

  return {
    user,
    token,
    isAuthenticated,
    isAdmin,
    login,
    logout,
  };
});
