<script setup>
defineProps({
  count: { type: Number, default: 0 },
  max: { type: Number, default: Number.MAX_SAFE_INTEGER },
});
defineEmits(["change"]);
</script>
<template>
  <div class="counter">
    <button
      type="button"
      aria-label="Меньше"
      class="counter__button counter__button--minus"
      :disabled="!count"
      @click="$emit('change', count - 1)"
    ></button
    ><input readonly class="counter__input" :value="count" /><button
      type="button"
      aria-label="Больше"
      class="counter__button counter__button--plus"
      :disabled="count >= max"
      @click="$emit('change', count + 1)"
    ></button>
  </div>
</template>
