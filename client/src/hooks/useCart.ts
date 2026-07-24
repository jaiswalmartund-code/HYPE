import { useState, useEffect, useMemo, useCallback } from 'react'
import { CartLine, Product } from '../types'
import { cartApi } from '../api/cartApi'

export function useCart() {
  const [cart, setCart] = useState<CartLine[]>([])
  const [cartOpen, setCartOpen] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(true)

  // Hydrate cart from Backend API on mount
  const syncCart = useCallback(async () => {
    try {
      setLoading(true)
      const serverCart = await cartApi.getCart()
      if (Array.isArray(serverCart)) {
        setCart(serverCart)
      }
    } catch (err: any) {
      console.warn('Cart initial fetch failed, maintaining local cart state.', err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    syncCart()
  }, [syncCart])

  const addToCart = async (product: Product, quantity = 1) => {
    // 1. Optimistic local UI update
    setCart((current) => {
      const existing = current.find((line) => line.productName === product.name)
      if (existing) {
        return current.map((line) =>
          line.productName === product.name
            ? { ...line, quantity: line.quantity + quantity }
            : line
        )
      }
      return [...current, { productName: product.name, quantity, product }]
    })
    setCartOpen(true)

    // 2. Sync to Backend API
    try {
      await cartApi.addToCart(product.name, quantity, product._id)
      syncCart() // Refresh with server IDs
    } catch (err: any) {
      console.error('Failed to sync added cart item to backend:', err.message)
    }
  }

  const updateQuantity = async (lineIdOrName: string, quantity: number) => {
    // 1. Optimistic local UI update
    setCart((current) =>
      current
        .map((line) => {
          if (line._id === lineIdOrName || line.productName === lineIdOrName) {
            return { ...line, quantity }
          }
          return line
        })
        .filter((line) => line.quantity > 0)
    )

    // 2. Sync to Backend API
    try {
      const target = cart.find((item) => item._id === lineIdOrName || item.productName === lineIdOrName)
      if (target?._id) {
        await cartApi.updateQuantity(target._id, quantity)
      }
    } catch (err: any) {
      console.error('Failed to update cart quantity on backend:', err.message)
    }
  }

  const removeFromCart = async (lineIdOrName: string) => {
    const target = cart.find((item) => item._id === lineIdOrName || item.productName === lineIdOrName)

    // 1. Optimistic local UI update
    setCart((current) =>
      current.filter((line) => line._id !== lineIdOrName && line.productName !== lineIdOrName)
    )

    // 2. Sync to Backend API
    try {
      if (target?._id) {
        await cartApi.removeFromCart(target._id)
      } else {
        await cartApi.removeFromCart(lineIdOrName)
      }
    } catch (err: any) {
      console.error('Failed to remove cart item on backend:', err.message)
    }
  }

  const clearCart = async () => {
    setCart([])
    try {
      await cartApi.clearCart()
    } catch (err: any) {
      console.error('Failed to clear cart on backend:', err.message)
    }
  }

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart])
  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0),
    [cart]
  )

  return {
    cart,
    cartOpen,
    setCartOpen,
    cartCount,
    cartSubtotal,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    loading,
    refreshCart: syncCart
  }
}
