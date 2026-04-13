import { defineStore } from 'pinia';
import { ref } from 'vue';
import { User, Role, PaginatedResponse } from '../types/index';
import { userService } from '../services/user.service';
import { roleService } from '../services/role.service';

export const useUserStore = defineStore('user', () => {
  const users = ref<User[]>([]);
  const roles = ref<Role[]>([]);
  const currentUser = ref<User | null>(null);
  const isLoading = ref(false);
  const error = ref<string | null>(null);
  const pagination = ref({
    page: 1,
    pageSize: 10,
    total: 0,
    totalPages: 0,
  });

  async function fetchUsers(
    page: number = 1,
    pageSize: number = 10,
    search?: string,
    roleId?: string,
    status?: string
  ) {
    isLoading.value = true;
    error.value = null;
    try {
      const response = await userService.getAllUsers(page, pageSize, search, roleId, status);
      users.value = response.data;
      pagination.value = {
        page: response.page,
        pageSize: response.pageSize,
        total: response.total,
        totalPages: response.totalPages,
      };
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to fetch users';
    } finally {
      isLoading.value = false;
    }
  }

  async function fetchUserById(id: string) {
    isLoading.value = true;
    error.value = null;
    try {
      currentUser.value = await userService.getUserById(id);
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to fetch user';
    } finally {
      isLoading.value = false;
    }
  }

  async function createUser(data: {
    email: string;
    firstName: string;
    lastName: string;
    password: string;
    roleId: string;
  }) {
    isLoading.value = true;
    error.value = null;
    try {
      const newUser = await userService.createUser(data);
      users.value.push(newUser);
      return newUser;
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to create user';
      throw err;
    } finally {
      isLoading.value = false;
    }
  }

  async function updateUser(
    id: string,
    data: Partial<{
      firstName: string;
      lastName: string;
      status: 'active' | 'inactive' | 'suspended';
      roleId: string;
    }>
  ) {
    isLoading.value = true;
    error.value = null;
    try {
      const updatedUser = await userService.updateUser(id, data);
      const index = users.value.findIndex((u) => u.id === id);
      if (index !== -1) {
        users.value[index] = updatedUser;
      }
      if (currentUser.value?.id === id) {
        currentUser.value = updatedUser;
      }
      return updatedUser;
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to update user';
      throw err;
    } finally {
      isLoading.value = false;
    }
  }

  async function deleteUser(id: string) {
    isLoading.value = true;
    error.value = null;
    try {
      await userService.deleteUser(id);
      users.value = users.value.filter((u) => u.id !== id);
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to delete user';
      throw err;
    } finally {
      isLoading.value = false;
    }
  }

  async function fetchRoles() {
    try {
      roles.value = await roleService.getAllRoles();
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to fetch roles';
    }
  }

  async function bulkDeleteUsers(userIds: string[]) {
    isLoading.value = true;
    error.value = null;
    try {
      await userService.bulkDeleteUsers(userIds);
      users.value = users.value.filter((u) => !userIds.includes(u.id));
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to delete users';
      throw err;
    } finally {
      isLoading.value = false;
    }
  }

  async function bulkUpdateUserRole(userIds: string[], roleId: string) {
    isLoading.value = true;
    error.value = null;
    try {
      await userService.bulkUpdateUserRole(userIds, roleId);
      users.value.forEach((u) => {
        if (userIds.includes(u.id)) {
          u.roleId = roleId;
        }
      });
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to update user roles';
      throw err;
    } finally {
      isLoading.value = false;
    }
  }

  return {
    users,
    roles,
    currentUser,
    isLoading,
    error,
    pagination,
    fetchUsers,
    fetchUserById,
    createUser,
    updateUser,
    deleteUser,
    fetchRoles,
    bulkDeleteUsers,
    bulkUpdateUserRole,
  };
});
