<template>
  <section>
    <h1>О проекте</h1>
    <p>
      Домашнее задание: настроить <code>vue-router</code> с динамическими и
      вложенными маршрутами, а затем продемонстрировать серверный рендеринг с
      помощью Nuxt 3 (см. ветку <code>nuxt</code>).
    </p>
    <ul>
      <li>Динамический маршрут: <code>/user/:id</code></li>
      <li>Вложенные маршруты: <code>/user/:id</code> и <code>/user/:id/settings</code></li>
      <li>Catch-all маршрут для 404: <code>/:pathMatch(.*)*</code></li>
    </ul>
  </section>
</template>