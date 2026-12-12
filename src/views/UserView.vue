<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import UserCard from '@/components/UserCard.vue'

const props = defineProps<{
  id: string
}>()

const route = useRoute()

const userId = computed<string>(() => {
  const raw: string | string[] | undefined = props.id || (route.params.id as string | string[] | undefined)
  return Array.isArray(raw) ? raw[0] : (raw ?? '')
})
const isSettings = computed(() => route.name === 'user-settings')

const user = computed(() => ({
  id: userId.value,
  name: `Пользователь #${userId.value}`,
  role: userId.value === '42' ? 'Администратор' : 'Участник'
}))
</script>

<template>
  <section>
    <h1>Пользователь</h1>

    <UserCard v-bind="user">
      <p>
        Динамический параметр маршрута <code>:id</code> = <strong>{{ userId }}</strong>.
      </p>
    </UserCard>

    <nav class="sub-nav">
      <RouterLink :to="`/user/${userId}`" class="sub-nav__link">Профиль</RouterLink>
      <RouterLink :to="`/user/${userId}/settings`" class="sub-nav__link">Настройки</RouterLink>
    </nav>

    <p v-if="isSettings" class="hint">
      Сейчас открыт вложенный маршрут «Настройки» — внутри <code>UserView</code>
      рендерится дочерний <code>RouterView</code>.
    </p>

    <RouterView />
  </section>
</template>

<style scoped>
.sub-nav {
  display: flex;
  gap: 0.5rem;
  margin: 1.25rem 0;
}

.sub-nav__link {
  padding: 0.4rem 0.85rem;
  border: 1px solid #e4e7eb;
  border-radius: 6px;
  text-decoration: none;
  color: #323f4b;
  background-color: #ffffff;
}

.sub-nav__link.router-link-active {
  border-color: #1992d4;
  color: #1992d4;
}

.hint {
  padding: 0.6rem 0.85rem;
  border-left: 3px solid #1992d4;
  background-color: #ebf4ff;
  border-radius: 4px;
}
</style>