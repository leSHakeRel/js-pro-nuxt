import type { RouteRecordRaw } from 'vue-router'

import HomeView from '@/views/HomeView.vue'

/**
 * Маршруты приложения:
 * - `/user/:id` — динамический маршрут с вложенными маршрутами
 *   (`/user/:id` → профиль, `/user/:id/settings` → настройки);
 * - catch-all `/` для 404.
 */
export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/views/AboutView.vue')
  },
  {
    path: '/user/:id',
    name: 'user',
    component: () => import('@/views/UserView.vue'),
    props: true,
    children: [
      {
        path: '',
        name: 'user-profile',
        component: () => import('@/views/UserProfileView.vue')
      },
      {
        path: 'settings',
        name: 'user-settings',
        component: () => import('@/views/UserSettingsView.vue')
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue')
  }
]