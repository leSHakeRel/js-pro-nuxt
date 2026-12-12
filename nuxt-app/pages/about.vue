<template>
  <section>
    <h1>О проекте</h1>
    <p>
      Минимальный проект на <strong>Nuxt 3</strong> для демонстрации
      серверного рендеринга (SSR) и маршрутизации.
    </p>
    <ul>
      <li>Страницы: <code>/</code>, <code>/posts</code>, <code>/posts/:id</code> (динамический), <code>/about</code></li>
      <li>Данные получаются через <code>useFetch</code>/<code>useAsyncData</code> на сервере</li>
      <li>Nitro API: <code>/api/posts</code>, <code>/api/posts/:id</code></li>
    </ul>
  </section>
</template>