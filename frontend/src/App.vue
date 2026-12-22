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
    ><RouterView
  /></component>
</template>
