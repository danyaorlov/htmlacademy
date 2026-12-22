<template>
  <main class="layout">
    <div class="layout__sidebar sidebar">
      <RouterLink
        v-for="(label, path) in {
          orders: 'История заказов',
          profile: 'Мои данные',
        }"
        :key="path"
        :to="'/user/' + path"
        class="layout__link"
        active-class="layout__link--active"
        >{{ label }}</RouterLink
      >
    </div>
    <div class="layout__content"><RouterView /></div>
  </main>
</template>
