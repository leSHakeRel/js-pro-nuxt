import { describe, expect, it } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'

import { routes } from '@/router/routes'

function makeRouter() {
  return createRouter({
    history: createMemoryHistory(),
    routes
  })
}

describe('vue-router: динамические маршруты', () => {
  it('резолвит динамический маршрут /user/:id и передаёт параметр', async () => {
    const router = makeRouter()

    await router.push('/user/42')
    await router.isReady()

    // активируется дочерний маршрут по умолчанию (путь '')
    expect(router.currentRoute.value.name).toBe('user-profile')
    expect(router.currentRoute.value.matched[0]?.name).toBe('user')
    expect(router.currentRoute.value.params.id).toBe('42')
  })

  it('разные значения :id ведут к одному маршруту, но разным параметрам', async () => {
    const router = makeRouter()

    await router.push('/user/7')
    await router.isReady()
    expect(router.currentRoute.value.params.id).toBe('7')
    expect(router.currentRoute.value.matched[0]?.name).toBe('user')

    await router.push('/user/999')
    expect(router.currentRoute.value.params.id).toBe('999')
    expect(router.currentRoute.value.matched[0]?.name).toBe('user')
  })
})

describe('vue-router: вложенные маршруты', () => {
  it('маршрут /user/:id содержит дочерние маршруты', async () => {
    const router = makeRouter()

    await router.push('/user/42')
    await router.isReady()

    // matched: родительский UserView + дочерний профиль
    expect(router.currentRoute.value.matched).toHaveLength(2)
    expect(router.currentRoute.value.name).toBe('user-profile')
  })

  it('резолвит вложенный маршрут /user/:id/settings', async () => {
    const router = makeRouter()

    await router.push('/user/42/settings')
    await router.isReady()

    expect(router.currentRoute.value.name).toBe('user-settings')
    expect(router.currentRoute.value.params.id).toBe('42')
    expect(router.currentRoute.value.matched).toHaveLength(2)
  })
})

describe('vue-router: catch-all', () => {
  it('несуществующий путь попадает на маршрут not-found', async () => {
    const router = makeRouter()

    await router.push('/какая-то/несуществующая/страница')
    await router.isReady()

    expect(router.currentRoute.value.name).toBe('not-found')
  })
})