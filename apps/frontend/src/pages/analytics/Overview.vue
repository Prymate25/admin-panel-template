<template>
  <div class="p-8 space-y-8">
    <!-- Header -->
    <div>
      <h1 class="text-3xl font-bold text-gray-900">Analytics Overview</h1>
      <p class="text-gray-600 mt-1">System-wide analytics and insights</p>
    </div>

    <!-- Key Metrics -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div class="card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm font-medium">Total Users</p>
            <p class="text-3xl font-bold text-gray-900 mt-2">{{ metrics.totalUsers }}</p>
          </div>
          <svg class="w-12 h-12 text-primary-600 opacity-20" fill="currentColor" viewBox="0 0 20 20">
            <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v2h8v-2zM2 8a2 2 0 11-4 0 2 2 0 014 0zM8 15a4 4 0 00-8 0v2h8v-2z"></path>
          </svg>
        </div>
      </div>

      <div class="card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm font-medium">Active Users</p>
            <p class="text-3xl font-bold text-gray-900 mt-2">{{ metrics.activeUsers }}</p>
          </div>
          <svg class="w-12 h-12 text-green-600 opacity-20" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
          </svg>
        </div>
      </div>

      <div class="card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm font-medium">New This Month</p>
            <p class="text-3xl font-bold text-gray-900 mt-2">{{ metrics.newUsersThisMonth }}</p>
          </div>
          <svg class="w-12 h-12 text-blue-600 opacity-20" fill="currentColor" viewBox="0 0 20 20">
            <path d="M12 4.354a4 4 0 110 8.646 4 4 0 010-8.646M9 9H3v12a6 6 0 0 0 6 6h6a6 6 0 0 0 6-6V9h-6"></path>
          </svg>
        </div>
      </div>

      <div class="card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm font-medium">Conversion Rate</p>
            <p class="text-3xl font-bold text-gray-900 mt-2">{{ conversionRate }}%</p>
          </div>
          <svg class="w-12 h-12 text-yellow-600 opacity-20" fill="currentColor" viewBox="0 0 20 20">
            <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z"></path>
          </svg>
        </div>
      </div>
    </div>

    <!-- Charts Section -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- User Growth Chart -->
      <div class="card">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">User Growth (30 Days)</h3>
        <div class="h-64">
          <Line v-if="chartData.labels.length > 0" :data="chartData" :options="chartOptions" />
          <div v-else class="h-full bg-gray-50 rounded-lg flex items-center justify-center">
            <p class="text-gray-500">Loading chart data...</p>
          </div>
        </div>
      </div>

      <!-- Registration Sources -->
      <div class="card">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">Registration Sources</h3>
        <div class="space-y-4">
          <div v-for="source in metrics.registrationsBySource" :key="source.source">
            <div class="flex items-center justify-between mb-1">
              <span class="text-sm font-medium text-gray-700">{{ source.source }}</span>
              <span class="text-sm font-semibold text-gray-900">{{ source.count }}</span>
            </div>
            <div class="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                class="h-full bg-primary-600"
                :style="{ width: `${(source.count / metrics.totalUsers) * 100}%` }"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Users by Role -->
    <div class="card">
      <h3 class="text-lg font-semibold text-gray-900 mb-6">Users by Role</h3>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div v-for="role in metrics.usersByRole" :key="role.role" class="text-center">
          <div class="text-4xl font-bold text-primary-600 mb-2">{{ role.count }}</div>
          <p class="text-gray-600 font-medium">{{ role.role }}</p>
          <p class="text-xs text-gray-500 mt-1">
            {{ ((role.count / metrics.totalUsers) * 100).toFixed(1) }}% of total
          </p>
        </div>
      </div>
    </div>

    <!-- Navigation -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <router-link
        to="/analytics/users"
        class="card hover:shadow-md transition-shadow cursor-pointer"
      >
        <h3 class="text-lg font-semibold text-gray-900 mb-2">User Analytics</h3>
        <p class="text-gray-600 text-sm">View detailed user engagement metrics and activity</p>
        <div class="mt-4 text-primary-600 font-medium">View Details →</div>
      </router-link>

      <router-link
        to="/analytics/system"
        class="card hover:shadow-md transition-shadow cursor-pointer"
      >
        <h3 class="text-lg font-semibold text-gray-900 mb-2">System Metrics</h3>
        <p class="text-gray-600 text-sm">Monitor system performance and health metrics</p>
        <div class="mt-4 text-primary-600 font-medium">View Details →</div>
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { analyticsService } from '../../services/analytics.service';
import { AnalyticsData } from '../../types/index';
import { Line } from 'vue-chartjs';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const metrics = ref<AnalyticsData>({
  totalUsers: 0,
  activeUsers: 0,
  newUsersThisMonth: 0,
  userGrowth: [],
  usersByRole: [],
  registrationsBySource: [],
});

const conversionRate = computed(() => {
  if (metrics.value.totalUsers === 0) return 0;
  return ((metrics.value.activeUsers / metrics.value.totalUsers) * 100).toFixed(1);
});

const chartData = computed(() => {
  if (!metrics.value.userGrowth.length) return { labels: [], datasets: [] };
  
  const sortedData = [...metrics.value.userGrowth].sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  return {
    labels: sortedData.map(d => {
      const date = new Date(d.date);
      return `${date.getMonth() + 1}/${date.getDate()}`;
    }),
    datasets: [
      {
        label: 'Total Users',
        data: sortedData.map(d => d.count),
        borderColor: '#0ea5e9',
        backgroundColor: 'rgba(14, 165, 233, 0.1)',
        borderWidth: 2,
        pointBackgroundColor: '#0ea5e9',
        pointRadius: 3,
        pointHoverRadius: 5,
        fill: true,
        tension: 0.4
      }
    ]
  };
});

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false
    },
    tooltip: {
      mode: 'index',
      intersect: false,
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      grid: {
        color: '#f3f4f6'
      }
    },
    x: {
      grid: {
        display: false
      }
    }
  }
};

onMounted(async () => {
  try {
    metrics.value = await analyticsService.getDashboardMetrics();
  } catch (error) {
    console.error('Failed to load analytics:', error);
  }
});
</script>
