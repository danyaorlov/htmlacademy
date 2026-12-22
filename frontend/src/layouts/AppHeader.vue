<template>
  <header class="header">
    <div class="header__logo">
      <RouterLink to="/" class="logo">
        <img
          src="/img/logo.svg"
          alt="V!U!E! Pizza logo"
          width="90"
          height="40"
        />
      </RouterLink>
    </div>
    <div class="header__cart">
      <RouterLink to="/cart">0 ₽</RouterLink>
    </div>
    <div class="header__user">
      <RouterLink to="/login" class="header__login"
        ><span>Войти</span></RouterLink
      >
      <RouterLink to="/user">Мои данные</RouterLink>
    </div>
  </header>
</template>
<style lang="scss">
@use "@/assets/scss/layout/header.scss";
@use "@/assets/scss/blocks/logo.scss";
</style>
