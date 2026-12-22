<script setup>
import AppLayout from "@/layouts/AppLayout.vue";
import PlainLayout from "@/layouts/PlainLayout.vue";
import { useData } from "@/stores";
import { ref } from "vue";
const data = useData(),
  error = ref("");
async function load() {
  error.value = "";
  try {
    await data.load();
  } catch (e) {
    error.value = e.message;
  }
}
load();
</script>
<template>
  <div v-if="error" class="container">
    {{ error }} <button class="button" @click="load">Повторить</button>
  </div>
  <p v-else-if="!data.ready">Загрузка меню…</p>
  <component :is="$route.meta.plain ? PlainLayout : AppLayout" v-else
    ><RouterView v-slot="{ Component, route }"
      ><Transition name="slide" mode="out-in"
        ><div :key="route.path" class="screen">
          <component :is="Component" /></div></Transition></RouterView
  ></component>
</template>

<style>
.screen {
  display: flex;
  flex-direction: column;
  flex: 1;
}
@media (prefers-reduced-motion: no-preference) {
  .fade-enter-active,
  .fade-leave-active,
  .slide-enter-active,
  .slide-leave-active {
    transition:
      opacity 0.2s,
      transform 0.2s;
  }
  .fade-enter-from,
  .fade-leave-to,
  .slide-enter-from,
  .slide-leave-to {
    opacity: 0;
  }
  .slide-enter-from {
    transform: translateX(24px);
  }
  .slide-leave-to {
    transform: translateX(-24px);
  }
  .pizza__filling {
    animation: appear 0.24s ease-out;
  }
  @keyframes appear {
    from {
      scale: 0.82;
      opacity: 0;
    }
    to {
      scale: 1;
      opacity: 1;
    }
  }
}
</style>
