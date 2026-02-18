import { useQuery } from '@tanstack/vue-query'
import { dashboardService } from '../services/dashboard.service'
import type { DashboardItem } from '../types/dashboard.types'

export function useDashboard() {
  const { data, isLoading, isError, error, refetch } = useQuery<DashboardItem[]>({
    queryKey: ['dashboard'],
    queryFn: () => dashboardService.getDashboard()
  })

  return {
    dashboardData: data,
    isLoading,
    isError,
    error,
    refetch
  }
}
