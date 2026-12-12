<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()
const userId = route.params.id
</script>

<template>
  <section class="nested">
    <h2>Профиль (вложенный маршрут)</h2>
    <p>
      Вы просматриваете профиль пользователя с ID <strong>{{ userId }}</strong>.
      Этот контент рендерится внутри <code>RouterView</code> родительского
      маршрута <code>/user/:id</code>.
    </p>
  </section>
</template>

<style scoped>
.nested {
  border: 1px dashed #cbd2d9;
  border-radius: 8px;
  padding: 1rem;
  background-color: #ffffff;
}
</style>