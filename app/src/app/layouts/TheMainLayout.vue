<script lang="ts" setup>
import TheAppHeader from '@/app/components/TheAppHeader.vue'
</script>

<template>
    <TheAppHeader />
    <section class="main-content">
        <slot></slot>
    </section>
</template>

<style scoped>
.main-content {
    padding: 1.5rem;
}
</style>