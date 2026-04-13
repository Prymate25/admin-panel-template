<template>
  <nav class="bg-white shadow-sm border-b border-gray-200" :style="{ marginLeft: sidebarWidth }">
    <div class="px-6 py-4 flex items-center justify-between">
      <div class="flex-1">
        <h1 class="text-xl font-semibold text-gray-900">{{ pageTitle }}</h1>
      </div>

      <div class="flex items-center gap-4">
        <!-- Notifications -->
        <div class="relative">
          <button class="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <svg
              class="w-5 h-5 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
          </button>
        </div>

        <!-- User Menu -->
        <div class="relative">
          <button
            @click="showUserMenu = !showUserMenu"
            class="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <div class="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
              {{ userInitials }}
            </div>
            <span class="text-sm font-medium text-gray-900">{{ userName }}</span>
          </button>

          <!-- Dropdown Menu -->
          <div
            v-if="showUserMenu"
            class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50"
          >
            <router-link
              to="/profile"
              class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 first:rounded-t-lg"
            >
              Profile
            </router-link>
            <router-link
              to="/settings"
              class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
            >
              Settings
            </router-link>
            <button
              @click="logout"
              class="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50 last:rounded-b-lg"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../../stores/auth.store';
import { useUiStore } from '../../stores/ui.store';

const router = useRouter();
const authStore = useAuthStore();
const uiStore = useUiStore();

const showUserMenu = ref(false);

const pageTitle = computed(() => {
  const titles: Record<string, string> = {
    '/dashboard': 'Dashboard',
    '/users': 'Users',
    '/roles': 'Roles',
    '/analytics': 'Analytics',
  };
  return titles[router.currentRoute.value.path] || 'Admin Panel';
});

const userName = computed(() => {
  return authStore.user ? `${authStore.user.firstName} ${authStore.user.lastName}` : 'User';
});

const userInitials = computed(() => {
  if (!authStore.user) return 'U';
  return `${authStore.user.firstName[0]}${authStore.user.lastName[0]}`.toUpperCase();
});

const sidebarWidth = computed(() => {
  return uiStore.sidebarOpen ? '256px' : '80px';
});

async function logout() {
  await authStore.logout();
  router.push('/login');
}
</script>
