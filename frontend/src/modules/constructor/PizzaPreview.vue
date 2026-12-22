<script setup>
import AppDrop from "@/common/components/AppDrop.vue";
const slug = (item) => item.image.split("/").pop().split(".")[0];
defineProps({
  pizza: { type: Object, required: true },
  selected: { type: Array, required: true },
});
defineEmits(["add"]);
</script>
<template>
  <AppDrop
    class="pizza"
    :class="
      'pizza--foundation--' +
      (pizza.doughId === 1 ? 'small' : 'big') +
      '-' +
      (pizza.sauceId === 1 ? 'tomato' : 'creamy')
    "
    @add="$emit('add', $event)"
    ><div class="pizza__wrapper">
      <div
        v-for="item in selected"
        :key="item.id"
        class="pizza__filling"
        :class="[
          'pizza__filling--' + slug(item),
          {
            'pizza__filling--second': pizza.amounts[item.id] >= 2,
            'pizza__filling--third': pizza.amounts[item.id] === 3,
          },
        ]"
      /></div
  ></AppDrop>
</template>
