<script setup>
import AppDrag from "@/common/components/AppDrag.vue";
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
        :class="'filling--' + slug(item)"
        :enabled="!(amounts[item.id] >= 3)"
        >{{ item.name }}</AppDrag
      >
      <div class="counter counter--orange ingredients__counter">
        <button
          type="button"
          aria-label="Меньше"
          class="counter__button counter__button--minus"
          :disabled="!(amounts[item.id] || 0)"
          @click="$emit('change', item.id, (amounts[item.id] || 0) - 1)"
        ></button
        ><input
          readonly
          class="counter__input"
          :value="amounts[item.id] || 0"
        /><button
          type="button"
          aria-label="Больше"
          class="counter__button counter__button--plus"
          :disabled="(amounts[item.id] || 0) >= 3"
          @click="$emit('change', item.id, (amounts[item.id] || 0) + 1)"
        ></button>
      </div>
    </li>
  </ul>
</template>
