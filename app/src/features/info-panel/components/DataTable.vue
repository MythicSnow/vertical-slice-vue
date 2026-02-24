<script lang="ts" setup>
import type { InfoPanelItem } from '../types/info-panel.types'

defineProps<{
  items: InfoPanelItem[] | undefined
  isLoading: boolean
  isError: boolean
  error: string | null
  refetch: () => void
}>()
</script>

<template>
  <div class="data-table-wrapper">
    <div v-if="isLoading" class="loading">Loading...</div>

    <div v-else-if="isError" class="error">
      Error: {{ error }}
    </div>

    <div v-else>
      <table class="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in items" :key="item.id">
            <td>{{ item.id }}</td>
            <td>{{ item.name }}</td>
            <td>{{ item.role }}</td>
          </tr>
        </tbody>
      </table>

      <button class="refresh-btn" @click="refetch">Refresh</button>
    </div>
  </div>
</template>

<style scoped>
.data-table-wrapper {
  padding: 1rem;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 1rem;
}

.data-table th,
.data-table td {
  padding: 0.75rem 1rem;
  text-align: left;
  border-bottom: 1px solid #e2e8f0;
}

.data-table th {
  background-color: #f7fafc;
  font-weight: 600;
  color: #4a5568;
  text-transform: uppercase;
  font-size: 0.75rem;
  letter-spacing: 0.05em;
}

.data-table tbody tr:hover {
  background-color: #f7fafc;
}

.loading {
  padding: 2rem;
  text-align: center;
  color: #718096;
}

.error {
  padding: 1rem;
  color: #e53e3e;
  background-color: #fff5f5;
  border: 1px solid #feb2b2;
  border-radius: 0.375rem;
}

.refresh-btn {
  margin-top: 0.5rem;
  padding: 0.5rem 1rem;
  background-color: #4299e1;
  color: white;
  border: none;
  border-radius: 0.375rem;
  cursor: pointer;
  font-size: 0.875rem;
}

.refresh-btn:hover {
  background-color: #3182ce;
}
</style>
