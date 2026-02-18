import { api } from '@/shared/plugins/axios'
import type { DashboardItem } from '../types/dashboard.types'


export const dashboardService = {
  async getDashboard(): Promise<DashboardItem[]> {
    return api.get<DashboardItem[]>('http://localhost:3001/api/dashboard')
  }
}
