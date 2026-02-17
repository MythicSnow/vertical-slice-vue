<script lang="ts" setup>
import { useDummyComposable } from '../composables/useDummyComposable'

defineProps<{
  counter: number
}>()
const emit = defineEmits<{
  (e: 'btnClick'): void
}>()

function emitClick() {
  emit('btnClick')
}

const { dummy, doSomething } = useDummyComposable()
</script>
<template>
  <p>{{ counter }}</p>
  <p>Dummy: {{ dummy }}</p>
  <button @click="emitClick">Increase Counter</button>
  <button @click="doSomething">Dummy Action</button>
</template>