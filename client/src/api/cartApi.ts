import { request } from './client'
import { CartLine } from '../types'

export const cartApi = {
  getCart: () => {
    return request<CartLine[]>('/cart')
  },

  addToCart: (productName: string, quantity = 1, productId?: string) => {
    return request<CartLine>('/cart', {
      method: 'POST',
      body: JSON.stringify({ productName, quantity, productId })
    })
  },

  updateQuantity: (id: string, quantity: number) => {
    return request<CartLine>(`/cart/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ quantity })
    })
  },

  removeFromCart: (id: string) => {
    return request<void>(`/cart/${id}`, {
      method: 'DELETE'
    })
  },

  clearCart: () => {
    return request<void>('/cart', {
      method: 'DELETE'
    })
  }
}
