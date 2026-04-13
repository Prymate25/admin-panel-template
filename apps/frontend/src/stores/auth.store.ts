import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { User } from '../types/index';
import { authService } from '../services/auth.service';

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(localStorage.getItem('token'));
  const refreshToken = ref<string | null>(localStorage.getItem('refreshToken'));
  const user = ref<User | null>(null);
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  const isAuthenticated = computed(() => !!token.value && !!user.value);

  async function login(email: string, password: string) {
    isLoading.value = true;
    error.value = null;
    try {
      const response = await authService.login({ email, password });
      setToken(response.token);
      setRefreshToken(response.refreshToken);
      user.value = response.user;
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Login failed';
      throw err;
    } finally {
      isLoading.value = false;
    }
  }

  async function register(email: string, password: string, firstName: string, lastName: string) {
    isLoading.value = true;
    error.value = null;
    try {
      const response = await authService.register({
        email,
        password,
        firstName,
        lastName,
      });
      setToken(response.token);
      setRefreshToken(response.refreshToken);
      user.value = response.user;
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Registration failed';
      throw err;
    } finally {
      isLoading.value = false;
    }
  }

  function setToken(newToken: string) {
    token.value = newToken;
    localStorage.setItem('token', newToken);
  }

  function setRefreshToken(newRefreshToken: string) {
    refreshToken.value = newRefreshToken;
    localStorage.setItem('refreshToken', newRefreshToken);
  }

  async function logout() {
    try {
      await authService.logout();
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      token.value = null;
      refreshToken.value = null;
      user.value = null;
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
    }
  }

  function setUser(newUser: User | null) {
    user.value = newUser;
  }

  return {
    token,
    refreshToken,
    user,
    isLoading,
    error,
    isAuthenticated,
    login,
    register,
    logout,
    setToken,
    setRefreshToken,
    setUser,
  };
});
