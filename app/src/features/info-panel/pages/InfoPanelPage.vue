<template>
  <h1>Info Panel</h1>
  <DataTable
    :items="infoPanelData"
    :isLoading="isLoading"
    :isError="isError"
    :error="error?.message ?? null"
    :refetch="refetch"
  />
</template>

<script lang="ts" setup>
import { useInfoPanel } from '../domain/useInfoPanel'
import DataTable from '../components/DataTable.vue'

const { infoPanelData, isLoading, isError, error, refetch } = useInfoPanel()
</script>
