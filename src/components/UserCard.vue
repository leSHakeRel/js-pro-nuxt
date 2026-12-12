<script setup lang="ts">
defineProps<{
  id: string | number
  name: string
  role?: string
}>()
</script>

<template>
  <article class="user-card">
    <h2 class="user-card__title">{{ name }}</h2>
    <p class="user-card__meta">ID: {{ id }}</p>
    <p v-if="role" class="user-card__meta">Роль: {{ role }}</p>
    <slot />
  </article>
</template>

<style scoped>
.user-card {
  border: 1px solid #e4e7eb;
  border-radius: 10px;
  padding: 1.25rem;
  background-color: #ffffff;
}

.user-card__title {
  margin: 0 0 0.5rem;
  font-size: 1.25rem;
}

.user-card__meta {
  margin: 0.25rem 0;
  color: #7b8794;
  font-size: 0.9rem;
}
</style>