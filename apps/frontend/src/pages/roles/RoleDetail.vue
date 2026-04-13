<template>
  <div class="p-8">
    <div class="mb-6">
      <router-link to="/roles" class="text-primary-600 hover:text-primary-700 font-medium">
        ← Back to Roles
      </router-link>
    </div>

    <div v-if="role" class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Role Info -->
      <div class="lg:col-span-2">
        <div class="card">
          <h2 class="text-2xl font-bold text-gray-900 mb-6">{{ role.name }}</h2>

          <div class="mb-6">
            <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <p class="text-gray-900">{{ role.description }}</p>
          </div>

          <div class="mb-6">
            <label class="block text-sm font-medium text-gray-700 mb-1">Created</label>
            <p class="text-gray-900">{{ formatDate(role.createdAt) }}</p>
          </div>

          <div v-if="!isDefaultRole(role.name)" class="pt-6 border-t border-gray-200 flex gap-3">
            <button
              @click="editRole"
              class="btn-primary"
            >
              Edit Role
            </button>
            <button
              @click="deleteRole"
              class="btn-danger"
            >
              Delete Role
            </button>
          </div>
        </div>
      </div>

      <!-- Permissions -->
      <div class="card">
        <h3 class="text-lg font-bold text-gray-900 mb-4">Permissions ({{ role.permissions.length }})</h3>

        <div class="space-y-2">
          <div
            v-for="perm in permissions"
            :key="perm.id"
            class="p-3 bg-gray-50 rounded-lg"
          >
            <p class="text-sm font-semibold text-gray-900">{{ perm.name }}</p>
            <p class="text-xs text-gray-600 mt-1">{{ perm.description }}</p>
            <p class="text-xs text-gray-500 mt-1">{{ perm.resource }} • {{ perm.action }}</p>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="text-center py-12">
      <p class="text-gray-600">Role not found</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { roleService } from '../../services/role.service';
import { useUiStore } from '../../stores/ui.store';
import { Role, Permission } from '../../types/index';

const router = useRouter();
const route = useRoute();
const uiStore = useUiStore();

const role = ref<Role | null>(null);
const permissions = ref<Permission[]>([]);

onMounted(async () => {
  const roleId = route.params.id as string;
  try {
    role.value = await roleService.getRoleById(roleId);
    permissions.value = await roleService.getPermissionsByRoleId(roleId);
  } catch (error) {
    uiStore.addNotification('Failed to load role', 'error');
  }
});

function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString();
}

function isDefaultRole(name: string): boolean {
  return ['Admin', 'Manager', 'User'].includes(name);
}

function editRole() {
  // Navigate to edit page (can be implemented later)
  uiStore.addNotification('Edit functionality coming soon', 'info');
}

async function deleteRole() {
  if (role.value && confirm('Are you sure you want to delete this role?')) {
    try {
      await roleService.deleteRole(role.value.id);
      uiStore.addNotification('Role deleted successfully', 'success');
      router.push('/roles');
    } catch (error: any) {
      uiStore.addNotification(error.response?.data?.message || 'Failed to delete role', 'error');
    }
  }
}
</script>
