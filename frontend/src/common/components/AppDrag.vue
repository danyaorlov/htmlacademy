<script setup>
const props = defineProps({
  id: { type: Number, required: true },
  enabled: Boolean,
});
function start(e) {
  if (!props.enabled) return e.preventDefault();
  e.dataTransfer.effectAllowed = "copy";
  e.dataTransfer.setData("text/plain", String(props.id));
}
</script>
<template>
  <span :draggable="enabled" @dragstart="start"><slot /></span>
</template>
