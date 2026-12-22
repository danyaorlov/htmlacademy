<script setup>
defineProps({
  items: { type: Array, required: true },
  selected: { type: Number, required: true },
});
defineEmits(["choose"]);
</script>
<template>
  <label
    v-for="(item, index) in items"
    :key="item.id"
    class="diameter__input"
    :class="'diameter__input--' + ['small', 'normal', 'big'][index]"
    ><input
      type="radio"
      name="size"
      class="visually-hidden"
      :value="item.id"
      :checked="item.id === selected"
      @change="$emit('choose', item.id)"
    /><span>{{ item.name }}</span></label
  >
</template>
