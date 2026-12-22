<script setup>
import { useCart, useProfile } from "@/stores";
import { useRouter } from "vue-router";
const router = useRouter();
const cart = useCart();
const profile = useProfile();

import { useAuth } from "@/stores/auth";
const auth = useAuth();
async function logout() {
  try {
    await auth.logout();
  } finally {
    router.replace("/");
  }
}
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
      <template v-if="profile.signed"
        ><RouterLink to="/user"
          ><img
            width="32"
            height="32"
            :src="'/api' + profile.user.avatar"
            alt=""
          />
          {{ profile.user.name }}</RouterLink
        ><button class="header__logout" @click="logout">Выйти</button></template
      ><RouterLink v-else to="/login" class="header__login"
        ><span>Войти</span></RouterLink
      >
    </div>
  </header>
</template>
<style lang="scss">
@use "@/assets/scss/layout/header.scss";
@use "@/assets/scss/blocks/logo.scss";
</style>
