<template>
    <h1>Dashboard</h1>
    <CounterView @btnClick="counterStore.increment" :counter="counterStore.count"></CounterView>
</template>
<script lang="ts" setup>
import { useCounterStore } from '../../../shared/stores/counter';
import CounterView from '../components/CounterView.vue';
const counterStore = useCounterStore();
</script>
