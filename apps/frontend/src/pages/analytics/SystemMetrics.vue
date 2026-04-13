<template>
  <div class="p-8 space-y-8">
    <!-- Header -->
    <div>
      <h1 class="text-3xl font-bold text-gray-900">System Metrics</h1>
      <p class="text-gray-600 mt-1">Monitor system performance and health</p>
    </div>

    <!-- Metrics Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div class="card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm font-medium">System Uptime</p>
            <p class="text-3xl font-bold text-gray-900 mt-2">{{ metrics.uptime?.toFixed(2) }}%</p>
          </div>
          <svg class="w-12 h-12 text-green-600 opacity-20" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
          </svg>
        </div>
      </div>

      <div class="card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm font-medium">API Response Time</p>
            <p class="text-3xl font-bold text-gray-900 mt-2">{{ metrics.apiResponseTime }}ms</p>
          </div>
          <svg class="w-12 h-12 text-blue-600 opacity-20" fill="currentColor" viewBox="0 0 20 20">
            <path d="M5.5 13a3.5 3.5 0 01-.369-6.98 4 4 0 117.753-1.3A4.5 4.5 0 1113.5 13H11V9.413l1.293 1.293a1 1 0 001.414-1.414l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13H5.5z"></path>
          </svg>
        </div>
      </div>

      <div class="card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm font-medium">Error Rate</p>
            <p class="text-3xl font-bold text-gray-900 mt-2">{{ metrics.errorRate?.toFixed(2) }}%</p>
          </div>
          <svg class="w-12 h-12 text-red-600 opacity-20" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"></path>
          </svg>
        </div>
      </div>

      <div class="card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm font-medium">DB Query Time</p>
            <p class="text-3xl font-bold text-gray-900 mt-2">{{ metrics.databaseQueryTime }}ms</p>
          </div>
          <svg class="w-12 h-12 text-purple-600 opacity-20" fill="currentColor" viewBox="0 0 20 20">
            <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></path>
            <path d="M21 3v6h-6"></path>
            <path d="M17 15a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></path>
            <path d="M3 21v-6h6"></path>
          </svg>
        </div>
      </div>
    </div>

    <!-- Performance Details -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Performance Indicators -->
      <div class="card">
        <h3 class="text-lg font-semibold text-gray-900 mb-6">Performance Indicators</h3>

        <div class="space-y-4">
          <!-- API Response Time -->
          <div>
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-medium text-gray-700">API Response Time</span>
              <span class="text-sm font-semibold text-gray-900">{{ metrics.apiResponseTime }}ms</span>
            </div>
            <div class="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                class="h-full"
                :class="{
                  'bg-green-600': metrics.apiResponseTime < 100,
                  'bg-yellow-600': metrics.apiResponseTime >= 100 && metrics.apiResponseTime < 200,
                  'bg-red-600': metrics.apiResponseTime >= 200,
                }"
                :style="{ width: `${Math.min((metrics.apiResponseTime / 300) * 100, 100)}%` }"
              ></div>
            </div>
            <p class="text-xs text-gray-600 mt-1">Target: < 100ms</p>
          </div>

          <!-- Error Rate -->
          <div>
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-medium text-gray-700">Error Rate</span>
              <span class="text-sm font-semibold text-gray-900">{{ metrics.errorRate?.toFixed(2) }}%</span>
            </div>
            <div class="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                class="h-full"
                :class="{
                  'bg-green-600': metrics.errorRate < 1,
                  'bg-yellow-600': metrics.errorRate >= 1 && metrics.errorRate < 3,
                  'bg-red-600': metrics.errorRate >= 3,
                }"
                :style="{ width: `${Math.min(metrics.errorRate, 100)}%` }"
              ></div>
            </div>
            <p class="text-xs text-gray-600 mt-1">Target: < 1%</p>
          </div>

          <!-- Database Query Time -->
          <div>
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-medium text-gray-700">Database Query Time</span>
              <span class="text-sm font-semibold text-gray-900">{{ metrics.databaseQueryTime }}ms</span>
            </div>
            <div class="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                class="h-full"
                :class="{
                  'bg-green-600': metrics.databaseQueryTime < 50,
                  'bg-yellow-600': metrics.databaseQueryTime >= 50 && metrics.databaseQueryTime < 100,
                  'bg-red-600': metrics.databaseQueryTime >= 100,
                }"
                :style="{ width: `${Math.min((metrics.databaseQueryTime / 150) * 100, 100)}%` }"
              ></div>
            </div>
            <p class="text-xs text-gray-600 mt-1">Target: < 50ms</p>
          </div>
        </div>
      </div>

      <!-- System Status -->
      <div class="card">
        <h3 class="text-lg font-semibold text-gray-900 mb-6">System Status</h3>

        <div class="space-y-4">
          <div class="flex items-center justify-between p-3 bg-green-50 rounded-lg">
            <div>
              <p class="text-sm font-medium text-green-900">API Server</p>
              <p class="text-xs text-green-700 mt-1">All systems operational</p>
            </div>
            <div class="w-3 h-3 bg-green-600 rounded-full"></div>
          </div>

          <div class="flex items-center justify-between p-3 bg-green-50 rounded-lg">
            <div>
              <p class="text-sm font-medium text-green-900">Database</p>
              <p class="text-xs text-green-700 mt-1">Connected and healthy</p>
            </div>
            <div class="w-3 h-3 bg-green-600 rounded-full"></div>
          </div>

          <div class="flex items-center justify-between p-3 bg-green-50 rounded-lg">
            <div>
              <p class="text-sm font-medium text-green-900">Cache Server</p>
              <p class="text-xs text-green-700 mt-1">Running normally</p>
            </div>
            <div class="w-3 h-3 bg-green-600 rounded-full"></div>
          </div>

          <div class="flex items-center justify-between p-3 bg-green-50 rounded-lg">
            <div>
              <p class="text-sm font-medium text-green-900">System Uptime</p>
              <p class="text-xs text-green-700 mt-1">{{ metrics.uptime?.toFixed(2) }}% availability</p>
            </div>
            <div class="w-3 h-3 bg-green-600 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Last Updated -->
    <div class="text-center text-sm text-gray-600">
      Last updated: {{ formatTime(metrics.timestamp) }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { analyticsService } from '../../services/analytics.service';
import { SystemMetrics } from '../../types/index';

const metrics = ref<SystemMetrics>({
  uptime: 0,
  apiResponseTime: 0,
  errorRate: 0,
  databaseQueryTime: 0,
  timestamp: new Date(),
});

onMounted(async () => {
  try {
    metrics.value = await analyticsService.getSystemMetrics();
  } catch (error) {
    console.error('Failed to load system metrics:', error);
  }
});

function formatTime(timestamp: Date | string): string {
  return new Date(timestamp).toLocaleTimeString();
}
</script>
