<template>
    <h1>Dashboard</h1>
    <CounterView @btnClick="counterStore.increment" :counter="counterStore.count"></CounterView>
    <DataView :dashboardData="dashboardData" :isLoading="isLoading" :isError="isError" :error="error?.message ?? null"
        :refetch="refetch"></DataView>
</template>
<script lang="ts" setup>
import { useCounterStore } from '../../../shared/stores/counter';
import { useDashboard } from '../domain/useDashboard';
import CounterView from '../components/CounterView.vue';
import DataView from '../components/DataView.vue';

const counterStore = useCounterStore();

const { dashboardData, isLoading, isError, error, refetch } = useDashboard();
</script>
