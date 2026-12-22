<script setup>
import AppLayout from "@/layouts/AppLayout.vue";
import PlainLayout from "@/layouts/PlainLayout.vue";
</script>
<template>
  <component :is="$route.meta.plain ? PlainLayout : AppLayout"
    ><RouterView
  /></component>
</template>
