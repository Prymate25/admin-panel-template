<template>
  <div class="p-8">
    <!-- Header -->
    <div class="flex items-center justify-between mb-8">
      <div>
        <h1 class="text-3xl font-bold text-gray-900">Roles & Permissions</h1>
        <p class="text-gray-600 mt-1">Manage system roles and their permissions</p>
      </div>
      <button
        @click="showCreateForm = true"
        class="btn-primary"
      >
        Create New Role
      </button>
    </div>

    <!-- Roles Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="role in roles" :key="role.id" class="card">
        <div class="flex items-start justify-between mb-4">
          <div>
            <h3 class="text-lg font-bold text-gray-900">{{ role.name }}</h3>
            <p class="text-sm text-gray-600 mt-1">{{ role.description }}</p>
          </div>
          <div v-if="!isDefaultRole(role.name)" class="flex gap-2">
            <button
              @click="editRole(role)"
              class="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <svg class="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
              </svg>
            </button>
            <button
              @click="deleteRole(role.id)"
              class="p-2 hover:bg-red-50 rounded-lg transition-colors"
            >
              <svg class="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
              </svg>
            </button>
          </div>
        </div>

        <div class="space-y-2">
          <p class="text-xs font-semibold text-gray-700 uppercase">Permissions ({{ role.permissions.length }})</p>
          <div class="flex flex-wrap gap-1">
            <span
              v-for="perm in getPermissionNames(role.permissions).slice(0, 3)"
              :key="perm"
              class="px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs"
            >
              {{ perm }}
            </span>
            <span
              v-if="role.permissions.length > 3"
              class="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
            >
              +{{ role.permissions.length - 3 }} more
            </span>
          </div>
        </div>

        <router-link
          :to="`/roles/${role.id}`"
          class="mt-4 block text-center px-3 py-2 bg-gray-100 text-gray-900 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium"
        >
          View Details
        </router-link>
      </div>
    </div>

    <!-- Create/Edit Modal -->
    <div
      v-if="showCreateForm"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      @click.self="closeForm"
    >
      <div class="bg-white rounded-lg shadow-xl p-8 max-w-2xl w-full mx-4">
        <h2 class="text-2xl font-bold text-gray-900 mb-6">
          {{ editingRole ? 'Edit Role' : 'Create New Role' }}
        </h2>

        <form @submit.prevent="handleSubmit" class="space-y-6">
          <!-- Role Name -->
          <div>
            <label for="name" class="block text-sm font-medium text-gray-700 mb-1">
              Role Name
            </label>
            <input
              id="name"
              v-model="formData.name"
              type="text"
              required
              class="input-field"
              placeholder="e.g., Moderator"
            />
          </div>

          <!-- Description -->
          <div>
            <label for="description" class="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              id="description"
              v-model="formData.description"
              required
              class="input-field"
              rows="3"
              placeholder="Role description..."
            ></textarea>
          </div>

          <!-- Permissions -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-3">
              Permissions
            </label>
            <div class="space-y-2 max-h-48 overflow-y-auto">
              <label
                v-for="perm in allPermissions"
                :key="perm.id"
                class="flex items-center gap-2 cursor-pointer"
              >
                <input
                  type="checkbox"
                  :checked="formData.permissions.includes(perm.id)"
                  @change="togglePermission(perm.id)"
                  class="w-4 h-4 rounded"
                />
                <span class="text-sm text-gray-700">
                  {{ perm.name }}
                  <span class="text-xs text-gray-600">({{ perm.resource }}.{{ perm.action }})</span>
                </span>
              </label>
            </div>
          </div>

          <!-- Buttons -->
          <div class="flex gap-3 pt-4">
            <button
              type="submit"
              class="btn-primary"
            >
              {{ editingRole ? 'Update Role' : 'Create Role' }}
            </button>
            <button
              type="button"
              @click="closeForm"
              class="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue';
import { roleService } from '../../services/role.service';
import { useUiStore } from '../../stores/ui.store';
import { Role, Permission } from '../../types/index';

const uiStore = useUiStore();

const roles = ref<Role[]>([]);
const allPermissions = ref<Permission[]>([]);
const showCreateForm = ref(false);
const editingRole = ref<Role | null>(null);

const formData = reactive({
  name: '',
  description: '',
  permissions: [] as string[],
});

onMounted(async () => {
  await loadRoles();
  await loadPermissions();
});

async function loadRoles() {
  try {
    roles.value = await roleService.getAllRoles();
  } catch (error) {
    uiStore.addNotification('Failed to load roles', 'error');
  }
}

async function loadPermissions() {
  try {
    allPermissions.value = await roleService.getAllPermissions();
  } catch (error) {
    uiStore.addNotification('Failed to load permissions', 'error');
  }
}

function getPermissionNames(permIds: string[]): string[] {
  return permIds
    .map((id) => allPermissions.value.find((p) => p.id === id)?.name)
    .filter(Boolean) as string[];
}

function isDefaultRole(name: string): boolean {
  return ['Admin', 'Manager', 'User'].includes(name);
}

function editRole(role: Role) {
  editingRole.value = role;
  formData.name = role.name;
  formData.description = role.description;
  formData.permissions = [...role.permissions];
  showCreateForm.value = true;
}

function togglePermission(permId: string) {
  const index = formData.permissions.indexOf(permId);
  if (index > -1) {
    formData.permissions.splice(index, 1);
  } else {
    formData.permissions.push(permId);
  }
}

function closeForm() {
  showCreateForm.value = false;
  editingRole.value = null;
  formData.name = '';
  formData.description = '';
  formData.permissions = [];
}

async function handleSubmit() {
  try {
    if (editingRole.value) {
      await roleService.updateRole(editingRole.value.id, {
        name: formData.name,
        description: formData.description,
        permissions: formData.permissions,
      });
      uiStore.addNotification('Role updated successfully', 'success');
    } else {
      await roleService.createRole({
        name: formData.name,
        description: formData.description,
        permissions: formData.permissions,
      });
      uiStore.addNotification('Role created successfully', 'success');
    }
    closeForm();
    await loadRoles();
  } catch (error: any) {
    uiStore.addNotification(error.response?.data?.message || 'Failed to save role', 'error');
  }
}

async function deleteRole(roleId: string) {
  if (confirm('Are you sure you want to delete this role?')) {
    try {
      await roleService.deleteRole(roleId);
      uiStore.addNotification('Role deleted successfully', 'success');
      await loadRoles();
    } catch (error: any) {
      uiStore.addNotification(error.response?.data?.message || 'Failed to delete role', 'error');
    }
  }
}
</script>
