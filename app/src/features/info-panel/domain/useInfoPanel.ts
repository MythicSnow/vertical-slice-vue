import { useQuery } from '@tanstack/vue-query'
import { infoPanelService } from '../services/info-panel.service'
import type { InfoPanelItem } from '../types/info-panel.types'

export function useInfoPanel() {
  const { data, isLoading, isError, error, refetch } = useQuery<InfoPanelItem[]>({
    queryKey: ['info-panel'],
    queryFn: () => infoPanelService.getData(),
  })

  return {
    infoPanelData: data,
    isLoading,
    isError,
    error,
    refetch,
  }
}
