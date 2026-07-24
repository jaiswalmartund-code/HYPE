import { useState, useEffect } from 'react'
import { GuideItem } from '../types'
import { request } from '../api/client'

export function useGuides() {
  const [guides, setGuides] = useState<GuideItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    request<GuideItem[]>('/guides')
      .then(setGuides)
      .catch((err) => console.error('Failed to load guides:', err))
      .finally(() => setLoading(false))
  }, [])

  return { guides, loading }
}
