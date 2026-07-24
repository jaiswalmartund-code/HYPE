import { useState, useEffect } from 'react'
import { StudioStatData } from '../types'
import { request } from '../api/client'

export function useStudioStats() {
  const [studioStats, setStudioStats] = useState<StudioStatData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    request<StudioStatData>('/studio/stats')
      .then(setStudioStats)
      .catch((err) => console.error('Failed to load studio stats:', err))
      .finally(() => setLoading(false))
  }, [])

  return { studioStats, loading }
}
