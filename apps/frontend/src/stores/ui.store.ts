import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useUiStore = defineStore('ui', () => {
  const sidebarOpen = ref(true);
  const theme = ref<'light' | 'dark'>('light');
  const notifications = ref<Array<{
    id: string;
    type: 'success' | 'error' | 'warning' | 'info';
    message: string;
    timeout?: number;
  }>>([]);

  function toggleSidebar() {
    sidebarOpen.value = !sidebarOpen.value;
  }

  function setSidebarOpen(open: boolean) {
    sidebarOpen.value = open;
  }

  function toggleTheme() {
    theme.value = theme.value === 'light' ? 'dark' : 'light';
  }

  function setTheme(newTheme: 'light' | 'dark') {
    theme.value = newTheme;
  }

  function addNotification(
    message: string,
    type: 'success' | 'error' | 'warning' | 'info' = 'info',
    timeout: number = 5000
  ) {
    const id = `notification-${Date.now()}`;
    notifications.value.push({ id, message, type, timeout });

    if (timeout > 0) {
      setTimeout(() => {
        removeNotification(id);
      }, timeout);
    }

    return id;
  }

  function removeNotification(id: string) {
    notifications.value = notifications.value.filter((n) => n.id !== id);
  }

  function clearNotifications() {
    notifications.value = [];
  }

  return {
    sidebarOpen,
    theme,
    notifications,
    toggleSidebar,
    setSidebarOpen,
    toggleTheme,
    setTheme,
    addNotification,
    removeNotification,
    clearNotifications,
  };
});
