<template>
  <div class="flex h-screen bg-gray-50">
    <Sidebar />
    <div :style="{ marginLeft: sidebarWidth }" class="flex-1 flex flex-col overflow-hidden transition-all duration-300">
      <Navbar />
      <main class="flex-1 overflow-auto">
        <slot />
      </main>
    </div>

    <!-- Notifications -->
    <div class="fixed bottom-4 right-4 space-y-2 z-50">
      <transition-group name="notification">
        <div
          v-for="notification in notifications"
          :key="notification.id"
          :class="[
            'px-4 py-3 rounded-lg shadow-lg text-white animate-slide-in',
            {
              'bg-green-500': notification.type === 'success',
              'bg-red-500': notification.type === 'error',
              'bg-yellow-500': notification.type === 'warning',
              'bg-blue-500': notification.type === 'info',
            },
          ]"
        >
          {{ notification.message }}
        </div>
      </transition-group>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import Sidebar from './Sidebar.vue';
import Navbar from './Navbar.vue';
import { useUiStore } from '../../stores/ui.store';

const uiStore = useUiStore();

const sidebarWidth = computed(() => {
  return uiStore.sidebarOpen ? '256px' : '80px';
});

const notifications = computed(() => uiStore.notifications);
</script>

<style scoped>
.notification-enter-active,
.notification-leave-active {
  transition: all 0.3s ease;
}

.notification-enter-from {
  opacity: 0;
  transform: translateX(30px);
}

.notification-leave-to {
  opacity: 0;
  transform: translateX(30px);
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.animate-slide-in {
  animation: slideIn 0.3s ease;
}
</style>
