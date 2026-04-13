<template>
  <div class="p-8">
    <!-- Header -->
    <div class="flex items-center justify-between mb-8">
      <div>
        <h1 class="text-3xl font-bold text-gray-900">Users</h1>
        <p class="text-gray-600 mt-1">Manage system users and their roles</p>
      </div>
      <router-link
        to="/users/new"
        class="btn-primary"
      >
        Add New User
      </router-link>
    </div>

    <!-- Filters -->
    <div class="card mb-6">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Search</label>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search by name or email..."
            class="input-field"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Role</label>
          <select v-model="selectedRole" class="input-field">
            <option value="">All Roles</option>
            <option v-for="role in userStore.roles" :key="role.id" :value="role.id">
              {{ role.name }}
            </option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <select v-model="selectedStatus" class="input-field">
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="suspended">Suspended</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Users Table -->
    <div class="card">
      <div v-if="userStore.isLoading" class="flex items-center justify-center py-12">
        <div class="text-center">
          <svg class="animate-spin h-8 w-8 text-primary-600 mx-auto mb-4" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path
              class="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          <p class="text-gray-600">Loading users...</p>
        </div>
      </div>

      <div v-else-if="userStore.users.length === 0" class="text-center py-12">
        <p class="text-gray-600">No users found</p>
      </div>

      <div v-else class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-gray-200">
              <th class="text-left px-4 py-3 text-sm font-semibold text-gray-700">
                <input type="checkbox" @change="toggleSelectAll" />
              </th>
              <th class="text-left px-4 py-3 text-sm font-semibold text-gray-700">Name</th>
              <th class="text-left px-4 py-3 text-sm font-semibold text-gray-700">Email</th>
              <th class="text-left px-4 py-3 text-sm font-semibold text-gray-700">Role</th>
              <th class="text-left px-4 py-3 text-sm font-semibold text-gray-700">Status</th>
              <th class="text-left px-4 py-3 text-sm font-semibold text-gray-700">Last Login</th>
              <th class="text-left px-4 py-3 text-sm font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="user in userStore.users" :key="user.id" class="table-row">
              <td class="px-4 py-3">
                <input
                  type="checkbox"
                  :checked="selectedUsers.includes(user.id)"
                  @change="toggleUserSelection(user.id)"
                />
              </td>
              <td class="px-4 py-3 text-sm text-gray-900">{{ user.firstName }} {{ user.lastName }}</td>
              <td class="px-4 py-3 text-sm text-gray-600">{{ user.email }}</td>
              <td class="px-4 py-3 text-sm text-gray-600">
                {{ getRoleName(user.roleId) }}
              </td>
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
              <td class="px-4 py-3 text-sm">
                <div class="flex gap-2">
                  <router-link
                    :to="`/users/${user.id}`"
                    class="text-primary-600 hover:text-primary-700 font-medium"
                  >
                    View
                  </router-link>
                  <button
                    @click="deleteUser(user.id)"
                    class="text-red-600 hover:text-red-700 font-medium"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      <div v-if="userStore.pagination.totalPages > 1" class="flex items-center justify-between px-4 py-4 border-t border-gray-200">
        <div class="text-sm text-gray-600">
          Page {{ userStore.pagination.page }} of {{ userStore.pagination.totalPages }}
        </div>
        <div class="flex gap-2">
          <button
            @click="previousPage"
            :disabled="userStore.pagination.page === 1"
            class="px-3 py-1 border border-gray-300 rounded-lg disabled:opacity-50"
          >
            Previous
          </button>
          <button
            @click="nextPage"
            :disabled="userStore.pagination.page === userStore.pagination.totalPages"
            class="px-3 py-1 border border-gray-300 rounded-lg disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>

    <!-- Bulk Actions -->
    <div v-if="selectedUsers.length > 0" class="fixed bottom-4 left-4 right-4 bg-white rounded-lg shadow-lg p-4 flex items-center justify-between">
      <span class="text-sm font-medium text-gray-900">
        {{ selectedUsers.length }} user(s) selected
      </span>
      <div class="flex gap-2">
        <select v-model="bulkRoleId" class="px-3 py-2 border border-gray-300 rounded-lg text-sm">
          <option value="">Select role to assign...</option>
          <option v-for="role in userStore.roles" :key="role.id" :value="role.id">
            {{ role.name }}
          </option>
        </select>
        <button
          @click="bulkUpdateRole"
          :disabled="!bulkRoleId"
          class="btn-primary disabled:opacity-50"
        >
          Assign Role
        </button>
        <button
          @click="bulkDelete"
          class="btn-danger"
        >
          Delete Selected
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { useUserStore } from '../../stores/user.store';
import { useUiStore } from '../../stores/ui.store';

const userStore = useUserStore();
const uiStore = useUiStore();

const searchQuery = ref('');
const selectedRole = ref('');
const selectedStatus = ref('');
const selectedUsers = ref<string[]>([]);
const bulkRoleId = ref('');

onMounted(async () => {
  await userStore.fetchRoles();
  await userStore.fetchUsers();
});

watch([searchQuery, selectedRole, selectedStatus], async () => {
  await userStore.fetchUsers(1, 10, searchQuery.value, selectedRole.value, selectedStatus.value);
});

function getRoleName(roleId: string): string {
  const role = userStore.roles.find((r) => r.id === roleId);
  return role?.name || 'Unknown';
}

function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString();
}

function toggleUserSelection(userId: string) {
  const index = selectedUsers.value.indexOf(userId);
  if (index > -1) {
    selectedUsers.value.splice(index, 1);
  } else {
    selectedUsers.value.push(userId);
  }
}

function toggleSelectAll(event: any) {
  if (event.target.checked) {
    selectedUsers.value = userStore.users.map((u) => u.id);
  } else {
    selectedUsers.value = [];
  }
}

async function deleteUser(userId: string) {
  if (confirm('Are you sure you want to delete this user?')) {
    try {
      await userStore.deleteUser(userId);
      uiStore.addNotification('User deleted successfully', 'success');
    } catch (error) {
      uiStore.addNotification('Failed to delete user', 'error');
    }
  }
}

async function bulkDelete() {
  if (confirm(`Delete ${selectedUsers.value.length} user(s)?`)) {
    try {
      await userStore.bulkDeleteUsers(selectedUsers.value);
      selectedUsers.value = [];
      uiStore.addNotification('Users deleted successfully', 'success');
    } catch (error) {
      uiStore.addNotification('Failed to delete users', 'error');
    }
  }
}

async function bulkUpdateRole() {
  if (!bulkRoleId.value) return;

  try {
    await userStore.bulkUpdateUserRole(selectedUsers.value, bulkRoleId.value);
    selectedUsers.value = [];
    bulkRoleId.value = '';
    uiStore.addNotification('User roles updated successfully', 'success');
  } catch (error) {
    uiStore.addNotification('Failed to update user roles', 'error');
  }
}

async function nextPage() {
  if (userStore.pagination.page < userStore.pagination.totalPages) {
    await userStore.fetchUsers(
      userStore.pagination.page + 1,
      10,
      searchQuery.value,
      selectedRole.value,
      selectedStatus.value
    );
  }
}

async function previousPage() {
  if (userStore.pagination.page > 1) {
    await userStore.fetchUsers(
      userStore.pagination.page - 1,
      10,
      searchQuery.value,
      selectedRole.value,
      selectedStatus.value
    );
  }
}
</script>
