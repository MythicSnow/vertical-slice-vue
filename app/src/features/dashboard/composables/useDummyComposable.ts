import { ref } from 'vue'

export function useDummyComposable() {
  const dummy = ref('dummy')
  function doSomething() {
    dummy.value = 'clicked'
  }
  return { dummy, doSomething }
}
