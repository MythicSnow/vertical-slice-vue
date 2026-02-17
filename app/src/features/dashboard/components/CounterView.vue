<script lang="ts" setup>
defineProps<{
  counter: number
}>()
const emit = defineEmits<{
  (e: 'btnClick'): void
}>()

function emitClick() {
  emit('btnClick')
}
</script>
<template>
    <p>{{ counter }}</p>
    <button @click="emitClick"></button>
</template>