<script setup>
import { useCart } from "@/stores";
const cart = useCart();
</script>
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
      <RouterLink to="/cart">{{ cart.total }} ₽</RouterLink>
    </div>
    <div class="header__user">
      <RouterLink to="/user" class="header__login"
        ><span>Профиль</span></RouterLink
      >
    </div>
  </header>
</template>
<style lang="scss">
@use "@/assets/scss/layout/header.scss";
@use "@/assets/scss/blocks/logo.scss";
</style>
