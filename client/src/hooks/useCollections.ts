import { useState, useEffect, useCallback } from 'react'
import { Collection } from '../types'
import { collectionsApi } from '../api/collectionsApi'

export function useCollections() {
  const [collections, setCollections] = useState<Collection[]>([])
  const [loading, setLoading] = useState<boolean>(true)

  const fetchCollections = useCallback(async () => {
    try {
      setLoading(true)
      const data = await collectionsApi.getCollections()
      setCollections(data || [])
    } catch (err: any) {
      console.error('Error fetching collections from backend API:', err.message)
      setCollections([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchCollections()
  }, [fetchCollections])

  return { collections, loading, refetch: fetchCollections }
}
