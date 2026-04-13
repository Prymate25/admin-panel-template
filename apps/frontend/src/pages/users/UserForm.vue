<template>
  <div class="p-8">
    <div class="mb-6">
      <router-link to="/users" class="text-primary-600 hover:text-primary-700 font-medium">
        ← Back to Users
      </router-link>
    </div>

    <div class="max-w-2xl">
      <div class="card">
        <h2 class="text-2xl font-bold text-gray-900 mb-6">Create New User</h2>

        <form @submit.prevent="handleSubmit" class="space-y-6">
          <!-- First Name -->
          <div>
            <label for="firstName" class="block text-sm font-medium text-gray-700 mb-1">
              First Name
            </label>
            <input
              id="firstName"
              v-model="form.firstName"
              type="text"
              required
              class="input-field"
              placeholder="John"
            />
          </div>

          <!-- Last Name -->
          <div>
            <label for="lastName" class="block text-sm font-medium text-gray-700 mb-1">
              Last Name
            </label>
            <input
              id="lastName"
              v-model="form.lastName"
              type="text"
              required
              class="input-field"
              placeholder="Doe"
            />
          </div>

          <!-- Email -->
          <div>
            <label for="email" class="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              required
              class="input-field"
              placeholder="john@example.com"
            />
          </div>

          <!-- Password -->
          <div>
            <label for="password" class="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              id="password"
              v-model="form.password"
              type="password"
              required
              class="input-field"
              placeholder="••••••••"
            />
            <p class="text-xs text-gray-600 mt-1">Minimum 8 characters</p>
          </div>

          <!-- Role -->
          <div>
            <label for="roleId" class="block text-sm font-medium text-gray-700 mb-1">
              Role
            </label>
            <select
              id="roleId"
              v-model="form.roleId"
              required
              class="input-field"
            >
              <option value="">Select a role</option>
              <option v-for="role in userStore.roles" :key="role.id" :value="role.id">
                {{ role.name }}
              </option>
            </select>
          </div>

          <!-- Error Message -->
          <div v-if="userStore.error" class="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            {{ userStore.error }}
          </div>

          <!-- Submit Button -->
          <div class="flex gap-3 pt-4">
            <button
              type="submit"
              :disabled="userStore.isLoading"
              class="btn-primary disabled:opacity-50"
            >
              <span v-if="userStore.isLoading" class="flex items-center justify-center gap-2">
                <svg class="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path
                    class="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Creating...
              </span>
              <span v-else>Create User</span>
            </button>
            <router-link
              to="/users"
              class="btn-secondary"
            >
              Cancel
            </router-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useUserStore } from '../../stores/user.store';
import { useUiStore } from '../../stores/ui.store';

const router = useRouter();
const userStore = useUserStore();
const uiStore = useUiStore();

const form = reactive({
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  roleId: '',
});

onMounted(async () => {
  await userStore.fetchRoles();
});

async function handleSubmit() {
  try {
    await userStore.createUser({
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      password: form.password,
      roleId: form.roleId,
    });
    uiStore.addNotification('User created successfully', 'success');
    router.push('/users');
  } catch (error) {
    // Error is handled by the store
  }
}
</script>
