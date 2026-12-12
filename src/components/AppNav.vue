<script setup lang="ts">
const links = [
  { to: '/', label: 'Главная' },
  { to: '/about', label: 'О проекте' },
  { to: '/user/42', label: 'Пользователь 42' }
]
</script>

<template>
  <nav class="nav">
    <RouterLink v-for="link in links" :key="link.to" :to="link.to" class="nav__link">
      {{ link.label }}
    </RouterLink>
  </nav>
</template>

<style scoped>
.nav {
  display: flex;
  gap: 0.75rem;
  padding: 1rem 1.5rem;
  background-color: #ffffff;
  border-bottom: 1px solid #e4e7eb;
}

.nav__link {
  color: #323f4b;
  text-decoration: none;
  padding: 0.35rem 0.75rem;
  border-radius: 6px;
  transition: background-color 0.15s ease;
}

.nav__link:hover {
  background-color: #ebf4ff;
}

.nav__link.router-link-active {
  background-color: #1992d4;
  color: #ffffff;
}
</style>