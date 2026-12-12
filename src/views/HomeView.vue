<script setup lang="ts">
import { computed } from 'vue'

const users = [
  { id: 1, name: 'Алиса', role: 'Администратор' },
  { id: 2, name: 'Борис', role: 'Разработчик' },
  { id: 3, name: 'Виктория', role: 'Аналитик' },
  { id: 42, name: 'Джейн', role: 'Дизайнер' }
]

const exampleLink = computed(() => `/user/${users[3]?.id ?? 42}`)
</script>

<template>
  <section>
    <h1>Главная</h1>
    <p>
      Это приложение демонстрирует работу <code>vue-router</code>: динамические
      маршруты (<code>/user/:id</code>) и вложенные маршруты
      (<code>/user/42/settings</code>).
    </p>

    <h2>Список пользователей (динамические маршруты)</h2>
    <ul class="user-list">
      <li v-for="user in users" :key="user.id">
        <RouterLink :to="`/user/${user.id}`">{{ user.name }}</RouterLink>
        — {{ user.role }}
      </li>
    </ul>

    <p>
      Пример вложенного маршрута:
      <RouterLink :to="`${exampleLink}/settings`">{{ exampleLink }}/settings</RouterLink>
    </p>
  </section>
</template>

<style scoped>
.user-list {
  line-height: 1.8;
}
</style>