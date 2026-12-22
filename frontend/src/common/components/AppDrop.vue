<script setup>
defineEmits(["add"]);
</script>
<template>
  <div
    @dragover.prevent
    @drop.prevent="
      $emit('add', Number($event.dataTransfer.getData('text/plain')))
    "
  >
    <slot />
  </div>
</template>
