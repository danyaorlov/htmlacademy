<script setup>
import AppDrag from "@/common/components/AppDrag.vue";
import AppCounter from "@/common/components/AppCounter.vue";
const slug = (item) => item.image.split("/").pop().split(".")[0];
defineProps({
  items: { type: Array, required: true },
  amounts: { type: Object, required: true },
});
defineEmits(["change"]);
</script>
<template>
  <ul class="ingredients__list">
    <li v-for="item in items" :key="item.id" class="ingredients__item">
      <AppDrag
        :id="item.id"
        class="filling"
        :style="{ '--ingredient': 'url(/api' + item.image + ')' }"
        :class="'filling--' + slug(item)"
        :enabled="!(amounts[item.id] >= 3)"
        >{{ item.name }}</AppDrag
      ><AppCounter
        class="counter--orange ingredients__counter"
        :count="amounts[item.id]"
        :max="3"
        @change="$emit('change', item.id, $event)"
      />
    </li>
  </ul>
</template>
<style>
.ingredients__item .filling::before {
  background-image: var(--ingredient);
}
</style>
