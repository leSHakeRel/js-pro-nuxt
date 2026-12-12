<script setup lang="ts">
import AppNav from '@/components/AppNav.vue'
</script>

<template>
  <div class="app">
    <header class="app__header">
      <AppNav />
    </header>

    <main class="app__main">
      <RouterView />
    </main>

    <footer class="app__footer">
      <p>Vue 3 + vue-router: динамические и вложенные маршруты</p>
    </footer>
  </div>
</template>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  font-family: system-ui, sans-serif;
  color: #1f2933;
  background-color: #f8fafc;
}

.app__main {
  flex: 1;
  width: 100%;
  max-width: 960px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
  box-sizing: border-box;
}

.app__footer {
  padding: 1rem;
  text-align: center;
  font-size: 0.85rem;
  color: #7b8794;
  border-top: 1px solid #e4e7eb;
}
</style>