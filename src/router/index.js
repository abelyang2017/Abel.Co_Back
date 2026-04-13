import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // 主要應用路由（使用 DefaultLayout）
    {
      path: '/',
      component: () => import('../layout/DefaultLayout.vue'),
      children: [
        // 根路徑重定向到第一個管理頁面
        {
          path: '',
          redirect: { name: 'home-banners' },
        },
        // 內容管理頁面（需要認證）
        {
          path: 'banners',
          name: 'home-banners',
          component: () => import('../views/BannerManagement.vue'),
          meta: { requiresAuth: true, layout: 'default' },
        },
        {
          path: 'hot-brands',
          name: 'home-hot-brands',
          component: () => import('../views/BrandsManageMent.vue'),
          meta: { requiresAuth: true, layout: 'default' },
        },
        {
          path: 'hot-tickets',
          name: 'home-hot-tickets',
          component: () => import('../views/TicketManageMent.vue'),
          meta: { requiresAuth: true, layout: 'default' },
        },
        {
          path: 'hot-themes',
          name: 'home-hot-themes',
          component: () => import('../views/ThemesManagement.vue'),
          meta: { requiresAuth: true, layout: 'default' },
        },
        {
          path: 'hot-stores',
          name: 'home-hot-stores',
          component: () => import('../views/StoresManageMent.vue'),
          meta: { requiresAuth: true, layout: 'default' },
        },
        {
          path: 'categories',
          name: 'home-categories',
          component: () => import('../views/CategoriesManageMent.vue'),
          meta: { requiresAuth: true, layout: 'default' },
        },
        {
          path: 'user-management',
          name: 'user-management',
          component: () => import('../views/UserManagement.vue'),
          meta: { requiresAuth: true, permission: 'users:read', layout: 'default' },
        },
        {
          path: 'permission-management',
          name: 'permission-management',
          component: () => import('../views/PermissionManagement.vue'),
          meta: { requiresAuth: true, permission: 'permissions:read', layout: 'default' },
        },
      ],
    },
  ],
})

export default router
