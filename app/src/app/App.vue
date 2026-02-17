<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const default_layout = "Main";
const layout = computed(() => {
  return `${route.meta.layout || default_layout}Layout`;
})
</script>

<template>
  <component :is="layout">
    <router-view v-slot="{Component}" :key="$route.fullPath">
      <transition name="fade" mode="out-in">
        <component :is="Component"/>
      </transition>
    </router-view>
  </component>
</template>

<style scoped lang="scss">
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
.fade-enter-active,
.fade-leave-to {
  transition: opacity 0.5s ease-out;
}
</style>
