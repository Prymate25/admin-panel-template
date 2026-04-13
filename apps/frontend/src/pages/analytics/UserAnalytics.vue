<template>
  <div class="p-8 space-y-8">
    <!-- Header -->
    <div>
      <h1 class="text-3xl font-bold text-gray-900">User Analytics</h1>
      <p class="text-gray-600 mt-1">Detailed user engagement and activity metrics</p>
    </div>

    <!-- Engagement Metrics -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm font-medium">Active Today</p>
            <p class="text-3xl font-bold text-gray-900 mt-2">{{ analytics.engagementMetrics?.activeToday || 0 }}</p>
          </div>
          <svg class="w-12 h-12 text-green-600 opacity-20" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
          </svg>
        </div>
      </div>

      <div class="card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm font-medium">Active This Week</p>
            <p class="text-3xl font-bold text-gray-900 mt-2">{{ analytics.engagementMetrics?.activeThisWeek || 0 }}</p>
          </div>
          <svg class="w-12 h-12 text-blue-600 opacity-20" fill="currentColor" viewBox="0 0 20 20">
            <path d="M5.5 13a3.5 3.5 0 01-.369-6.98 4 4 0 117.753-1.3A4.5 4.5 0 1113.5 13H11V9.413l1.293 1.293a1 1 0 001.414-1.414l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13H5.5z"></path>
          </svg>
        </div>
      </div>

      <div class="card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm font-medium">Active This Month</p>
            <p class="text-3xl font-bold text-gray-900 mt-2">{{ analytics.engagementMetrics?.activeThisMonth || 0 }}</p>
          </div>
          <svg class="w-12 h-12 text-purple-600 opacity-20" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"></path>
            <path fill-rule="evenodd" d="M4 5a2 2 0 012-2 1 1 0 000 2H3a1 1 0 00-1 1v12a1 1 0 001 1h14a1 1 0 001-1V6a1 1 0 00-1-1h-3a1 1 0 000-2 2 2 0 00-2 2H4z" clip-rule="evenodd"></path>
          </svg>
        </div>
      </div>
    </div>

    <!-- Login Frequency -->
    <div class="card">
      <h3 class="text-lg font-semibold text-gray-900 mb-6">Login Frequency Distribution</h3>
      <div class="grid grid-cols-3 gap-6">
        <div class="text-center">
          <div class="text-4xl font-bold text-primary-600 mb-2">{{ analytics.loginFrequency?.daily || 0 }}</div>
          <p class="text-gray-600 font-medium">Daily Users</p>
          <p class="text-xs text-gray-500 mt-1">Login every day</p>
        </div>
        <div class="text-center">
          <div class="text-4xl font-bold text-blue-600 mb-2">{{ analytics.loginFrequency?.weekly || 0 }}</div>
          <p class="text-gray-600 font-medium">Weekly Users</p>
          <p class="text-xs text-gray-500 mt-1">Login weekly</p>
        </div>
        <div class="text-center">
          <div class="text-4xl font-bold text-purple-600 mb-2">{{ analytics.loginFrequency?.monthly || 0 }}</div>
          <p class="text-gray-600 font-medium">Monthly Users</p>
          <p class="text-xs text-gray-500 mt-1">Login monthly</p>
        </div>
      </div>
    </div>

    <!-- Users Table -->
    <div class="card">
      <h3 class="text-lg font-semibold text-gray-900 mb-4">User Activity</h3>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-gray-200">
              <th class="text-left px-4 py-3 text-sm font-semibold text-gray-700">User</th>
              <th class="text-left px-4 py-3 text-sm font-semibold text-gray-700">Email</th>
              <th class="text-left px-4 py-3 text-sm font-semibold text-gray-700">Role</th>
              <th class="text-left px-4 py-3 text-sm font-semibold text-gray-700">Status</th>
              <th class="text-left px-4 py-3 text-sm font-semibold text-gray-700">Last Login</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="user in analytics.users" :key="user.id" class="table-row">
              <td class="px-4 py-3 text-sm text-gray-900">{{ user.name }}</td>
              <td class="px-4 py-3 text-sm text-gray-600">{{ user.email }}</td>
              <td class="px-4 py-3 text-sm text-gray-600">{{ user.role }}</td>
              <td class="px-4 py-3 text-sm">
                <span
                  :class="[
                    'px-2 py-1 rounded-full text-xs font-semibold',
                    {
                      'bg-green-100 text-green-800': user.status === 'active',
                      'bg-yellow-100 text-yellow-800': user.status === 'inactive',
                      'bg-red-100 text-red-800': user.status === 'suspended',
                    },
                  ]"
                >
                  {{ user.status }}
                </span>
              </td>
              <td class="px-4 py-3 text-sm text-gray-600">
                {{ user.lastLogin ? formatDate(user.lastLogin) : 'Never' }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { analyticsService } from '../../services/analytics.service';

const analytics = ref<any>({
  users: [],
  engagementMetrics: {},
  loginFrequency: {},
});

onMounted(async () => {
  try {
    analytics.value = await analyticsService.getUserAnalytics();
  } catch (error) {
    console.error('Failed to load user analytics:', error);
  }
});

function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString();
}
</script>
