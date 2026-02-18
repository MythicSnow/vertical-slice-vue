<script setup lang="ts">
import type { un } from 'vue-router/dist/index-Cu9B0wDz.mjs';
import type { DashboardItem } from '../types/dashboard.types';

defineProps<{
    dashboardData: DashboardItem[] | undefined,
    isLoading: boolean,
    isError: boolean,
    error: string | null,
    refetch: () => void
}>()

</script>
<template>
    <div v-if="isLoading">Loading...</div>
    <div v-else-if="isError">Error: {{ error }}</div>
    <div v-else>
        <div v-for="item in dashboardData" :key="item.id">
            {{ item.title }}: {{ item.value }}
        </div>
        <button @click="refetch">Refresh</button>
    </div>
</template>