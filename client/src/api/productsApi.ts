import { request } from './client'
import { Product } from '../types'

export async function createProduct(productData: Partial<Product>): Promise<Product> {
  return request<Product>('/products', {
    method: 'POST',
    body: JSON.stringify(productData)
  })
}

export const productsApi = {
  getProducts: (search?: string, category?: string) => {
    const params = new URLSearchParams()
    if (search) params.append('search', search)
    if (category) params.append('category', category)
    const queryString = params.toString() ? `?${params.toString()}` : ''
    return request<Product[]>(`/products${queryString}`)
  },

  getProductById: (id: string) => {
    return request<Product>(`/products/${id}`)
  },

  createProduct
}
