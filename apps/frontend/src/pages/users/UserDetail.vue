<template>
  <div class="p-8">
    <div class="mb-6">
      <router-link to="/users" class="text-primary-600 hover:text-primary-700 font-medium">
        ← Back to Users
      </router-link>
    </div>

    <div v-if="userStore.isLoading" class="flex items-center justify-center py-12">
      <p class="text-gray-600">Loading user...</p>
    </div>

    <div v-else-if="userStore.currentUser" class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- User Info Card -->
      <div class="lg:col-span-2">
        <div class="card">
          <h2 class="text-2xl font-bold text-gray-900 mb-6">User Information</h2>

          <div class="grid grid-cols-2 gap-6 mb-6">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">First Name</label>
              <p class="text-gray-900">{{ userStore.currentUser.firstName }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
              <p class="text-gray-900">{{ userStore.currentUser.lastName }}</p>
            </div>
          </div>

          <div class="mb-6">
            <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <p class="text-gray-900">{{ userStore.currentUser.email }}</p>
          </div>

          <div class="grid grid-cols-2 gap-6 mb-6">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Role</label>
              <p class="text-gray-900">{{ getRoleName(userStore.currentUser.roleId) }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <span
                :class="[
                  'px-3 py-1 rounded-full text-sm font-semibold inline-block',
                  {
                    'bg-green-100 text-green-800': userStore.currentUser.status === 'active',
                    'bg-yellow-100 text-yellow-800': userStore.currentUser.status === 'inactive',
                    'bg-red-100 text-red-800': userStore.currentUser.status === 'suspended',
                  },
                ]"
              >
                {{ userStore.currentUser.status }}
              </span>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-6">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Created</label>
              <p class="text-gray-900">{{ formatDate(userStore.currentUser.createdAt) }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Last Login</label>
              <p class="text-gray-900">
                {{ userStore.currentUser.lastLogin ? formatDate(userStore.currentUser.lastLogin) : 'Never' }}
              </p>
            </div>
          </div>

          <div class="mt-8 pt-6 border-t border-gray-200 flex gap-3">
            <router-link
              :to="`/users/${userStore.currentUser.id}/edit`"
              class="btn-primary"
            >
              Edit User
            </router-link>
            <button
              @click="deleteUser"
              class="btn-danger"
            >
              Delete User
            </button>
          </div>
        </div>
      </div>

      <!-- Activity Sidebar -->
      <div class="card">
        <h3 class="text-lg font-bold text-gray-900 mb-4">Recent Activity</h3>
        <div v-if="activityLogs.length === 0" class="text-center py-8">
          <p class="text-gray-600 text-sm">No activity yet</p>
        </div>
        <div v-else class="space-y-3">
          <div v-for="log in activityLogs" :key="log.id" class="pb-3 border-b border-gray-200 last:border-0">
            <p class="text-sm font-medium text-gray-900">{{ log.action }}</p>
            <p class="text-xs text-gray-600 mt-1">{{ formatTime(log.timestamp) }}</p>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="text-center py-12">
      <p class="text-gray-600">User not found</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useUserStore } from '../../stores/user.store';
import { useUiStore } from '../../stores/ui.store';
import { userService } from '../../services/user.service';

const router = useRouter();
const route = useRoute();
const userStore = useUserStore();
const uiStore = useUiStore();

const activityLogs = ref<any[]>([]);

onMounted(async () => {
  const userId = route.params.id as string;
  await userStore.fetchUserById(userId);
  await userStore.fetchRoles();

  try {
    activityLogs.value = await userService.getUserActivityLog(userId, 10);
  } catch (error) {
    console.error('Failed to load activity logs:', error);
  }
});

function getRoleName(roleId: string): string {
  const role = userStore.roles.find((r) => r.id === roleId);
  return role?.name || 'Unknown';
}

function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString();
}

function formatTime(timestamp: string | Date): string {
  const date = new Date(timestamp);
  return date.toLocaleTimeString();
}

async function deleteUser() {
  if (userStore.currentUser && confirm('Are you sure you want to delete this user?')) {
    try {
      await userStore.deleteUser(userStore.currentUser.id);
      uiStore.addNotification('User deleted successfully', 'success');
      router.push('/users');
    } catch (error) {
      uiStore.addNotification('Failed to delete user', 'error');
    }
  }
}
</script>
