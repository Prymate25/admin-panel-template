import axios, { AxiosInstance, AxiosError } from 'axios';
import { useAuthStore } from '../stores/auth.store';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add request interceptor to include auth token
    this.api.interceptors.request.use((config) => {
      const authStore = useAuthStore();
      if (authStore.token) {
        config.headers.Authorization = `Bearer ${authStore.token}`;
      }
      return config;
    });

    // Add response interceptor to handle token refresh
    this.api.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        const authStore = useAuthStore();

        if (error.response?.status === 401) {
          // Try to refresh token
          if (authStore.refreshToken) {
            try {
              const response = await this.api.post('/auth/refresh', {
                refreshToken: authStore.refreshToken,
              });
              authStore.setToken(response.data.token);
              authStore.setRefreshToken(response.data.refreshToken);

              // Retry original request
              if (error.config) {
                error.config.headers.Authorization = `Bearer ${response.data.token}`;
                return this.api(error.config);
              }
            } catch (refreshError) {
              authStore.logout();
              window.location.href = '/login';
            }
          } else {
            authStore.logout();
            window.location.href = '/login';
          }
        }

        return Promise.reject(error);
      }
    );
  }

  getApi(): AxiosInstance {
    return this.api;
  }
}

export const apiService = new ApiService();
export const api = apiService.getApi();
