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
    class="dough__input"
    :class="'dough__input--' + ['light', 'large'][index]"
    ><input
      type="radio"
      name="dough"
      class="visually-hidden"
      :value="item.id"
      :checked="item.id === selected"
      @change="$emit('choose', item.id)"
    /><b>{{ item.name }}</b
    ><span>{{ item.description }}</span></label
  >
</template>
