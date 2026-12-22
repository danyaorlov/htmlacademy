<script setup>
defineProps({
  items: { type: Array, required: true },
  selected: { type: Number, required: true },
});
defineEmits(["choose"]);
</script>
<template>
  <label v-for="item in items" :key="item.id" class="radio ingredients__input"
    ><input
      type="radio"
      name="sauce"
      :value="item.id"
      :checked="item.id === selected"
      @change="$emit('choose', item.id)"
    /><span>{{ item.name }}</span></label
  >
</template>
