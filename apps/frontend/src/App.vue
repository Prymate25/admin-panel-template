<template>
  <div id="app">
    <template v-if="authStore.isAuthenticated">
      <MainLayout>
        <router-view />
      </MainLayout>
    </template>
    <template v-else>
      <router-view />
    </template>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from './stores/auth.store';
import MainLayout from './components/layout/MainLayout.vue';

const authStore = useAuthStore();
</script>

<style>
#app {
  height: 100vh;
  overflow: hidden;
}
</style>
