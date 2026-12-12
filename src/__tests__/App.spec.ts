import { describe, expect, it } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'

import App from '@/App.vue'
import { routes } from '@/router/routes'

function makeRouter() {
  return createRouter({
    history: createMemoryHistory(),
    routes
  })
}

describe('App (интеграция роутера)', () => {
  it('рендерит навигацию и стартовую страницу', async () => {
    const router = makeRouter()
    const wrapper = mount(App, {
      global: { plugins: [router] }
    })

    await router.isReady()
    await flushPromises()

    expect(wrapper.find('nav').exists()).toBe(true)
    expect(wrapper.text()).toContain('Главная')
    expect(wrapper.text()).toContain('Список пользователей')
  })

  it('отображает динамическую страницу пользователя по /user/42', async () => {
    const router = makeRouter()
    const wrapper = mount(App, {
      global: { plugins: [router] }
    })

    await router.push('/user/42')
    await router.isReady()
    await flushPromises()

    expect(wrapper.text()).toContain('ID: 42')
    expect(wrapper.text()).toContain('Профиль (вложенный маршрут)')
  })

  it('отображает вложенную страницу настроек по /user/42/settings', async () => {
    const router = makeRouter()
    const wrapper = mount(App, {
      global: { plugins: [router] }
    })

    await router.push('/user/42/settings')
    await router.isReady()
    await flushPromises()

    expect(wrapper.text()).toContain('Настройки (вложенный маршрут)')
  })
})