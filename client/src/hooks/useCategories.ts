import { useState, useEffect } from 'react'
import { CategoryItem } from '../types'
import { request } from '../api/client'

export function useCategories() {
  const [categories, setCategories] = useState<CategoryItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    request<CategoryItem[]>('/categories')
      .then(setCategories)
      .catch((err) => console.error('Failed to load categories:', err))
      .finally(() => setLoading(false))
  }, [])

  return { categories, loading }
}
