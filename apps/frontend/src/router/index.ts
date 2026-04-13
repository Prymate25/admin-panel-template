import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router';
import { useAuthStore } from '../stores/auth.store';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/dashboard',
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../pages/auth/Login.vue'),
    meta: { requiresAuth: false },
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('../pages/auth/Register.vue'),
    meta: { requiresAuth: false },
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('../pages/dashboard/Dashboard.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/users',
    name: 'UserList',
    component: () => import('../pages/users/UserList.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/users/:id',
    name: 'UserDetail',
    component: () => import('../pages/users/UserDetail.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/users/new',
    name: 'UserForm',
    component: () => import('../pages/users/UserForm.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/roles',
    name: 'RoleList',
    component: () => import('../pages/roles/RoleList.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/roles/:id',
    name: 'RoleDetail',
    component: () => import('../pages/roles/RoleDetail.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/analytics',
    name: 'AnalyticsOverview',
    component: () => import('../pages/analytics/Overview.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/analytics/users',
    name: 'UserAnalytics',
    component: () => import('../pages/analytics/UserAnalytics.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/analytics/system',
    name: 'SystemMetrics',
    component: () => import('../pages/analytics/SystemMetrics.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('../pages/NotFound.vue'),
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();
  const requiresAuth = to.meta.requiresAuth !== false;

  if (requiresAuth && !authStore.isAuthenticated) {
    next('/login');
  } else if ((to.path === '/login' || to.path === '/register') && authStore.isAuthenticated) {
    next('/dashboard');
  } else {
    next();
  }
});

export default router;
