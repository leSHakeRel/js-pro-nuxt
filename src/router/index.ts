import { createRouter, createWebHistory } from 'vue-router'

import { routes } from '@/router/routes'

/**
 * Инстанс роутера для браузера (создаётся здесь, а не при импорте `routes`,
 * чтобы серверные/тестовые окружения могли импортировать только маршруты).
 */
export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export { routes } from '@/router/routes'

export default router