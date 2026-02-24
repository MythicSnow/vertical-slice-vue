import { api } from '@/shared/plugins/axios'
import type { InfoPanelItem } from '../types/info-panel.types'

export const infoPanelService = {
  async getData(): Promise<InfoPanelItem[]> {
    return api.get<InfoPanelItem[]>('http://localhost:3000/api/dummy')
  },
}
