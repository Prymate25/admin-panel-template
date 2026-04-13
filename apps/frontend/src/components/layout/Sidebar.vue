<template>
  <div
    :class="[
      'fixed left-0 top-0 h-full bg-gray-900 text-white transition-all duration-300 z-40',
      sidebarOpen ? 'w-64' : 'w-20',
    ]"
  >
    <div class="flex items-center justify-between p-4 border-b border-gray-700">
      <div v-if="sidebarOpen" class="text-xl font-bold">Admin Panel</div>
      <button
        @click="toggleSidebar"
        class="p-2 hover:bg-gray-800 rounded-lg transition-colors"
      >
        <svg
          class="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>
    </div>

    <nav class="p-4 space-y-2">
      <router-link
        v-for="item in menuItems"
        :key="item.path"
        :to="item.path"
        :class="[
          'flex items-center gap-3 px-4 py-2 rounded-lg transition-colors',
          'hover:bg-gray-800',
          $route.path.startsWith(item.path) ? 'bg-primary-600' : '',
        ]"
      >
        <svg
          class="w-5 h-5 flex-shrink-0"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            :d="item.icon"
          />
        </svg>
        <span v-if="sidebarOpen" class="truncate">{{ item.label }}</span>
      </router-link>
    </nav>
  </div>
</template>

<script setup lang="ts">
import { useUiStore } from '../../stores/ui.store';
import { useRouter } from 'vue-router';

const uiStore = useUiStore();
const router = useRouter();

const sidebarOpen = uiStore.sidebarOpen;

const menuItems = [
  {
    label: 'Dashboard',
    path: '/dashboard',
    icon: 'M3 12l2-12m0 0l7 16m-7-16l7-16m7 16l2 12m0 0v-5m0 5a5 5 0 1 0 10 0m-10 0a5 5 0 1 1 10 0',
  },
  {
    label: 'Users',
    path: '/users',
    icon: 'M12 4.354a4 4 0 110 8.646 4 4 0 010-8.646M9 9H3v12a6 6 0 0 0 6 6h6a6 6 0 0 0 6-6V9h-6',
  },
  {
    label: 'Roles',
    path: '/roles',
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
  },
  {
    label: 'Analytics',
    path: '/analytics',
    icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
  },
];

function toggleSidebar() {
  uiStore.toggleSidebar();
}
</script>
