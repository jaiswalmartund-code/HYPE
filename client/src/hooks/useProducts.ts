import { useState, useEffect, useCallback } from 'react'
import { Product } from '../types'
import { productsApi } from '../api/productsApi'

export function useProducts(searchQuery?: string, categoryFilter?: string) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true)
      const data = await productsApi.getProducts(searchQuery, categoryFilter)
      setProducts(data || [])
      setError(null)
    } catch (err: any) {
      console.error('Error fetching products from backend API:', err.message)
      setProducts([])
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [searchQuery, categoryFilter])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  const addProduct = async (newProductData: Partial<Product>) => {
    const created = await productsApi.createProduct(newProductData)
    setProducts(prev => [created, ...prev])
    return created
  }

  return { products, loading, error, refetch: fetchProducts, addProduct }
}
