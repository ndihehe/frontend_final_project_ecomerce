'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { USE_MOCK, apiRequest } from '@/services/api-client'
import { trackEvent } from '@/services/tracker'
import type { CartItem } from '@/types/api'
import { useAuth } from './AuthContext'

const CART_STORAGE_KEY = 'f2.cart'

interface CartContextValue {
  items: CartItem[]
  totalCount: number
  subtotal: number
  addItem: (item: Omit<CartItem, 'quantity'>, quantity?: number) => Promise<void>
  updateQuantity: (productId: string, quantity: number) => Promise<void>
  removeItem: (productId: string) => Promise<void>
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const { session } = useAuth()
  const [items, setItems] = useState<CartItem[]>([])

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || '[]') as CartItem[]
      if (Array.isArray(saved)) setItems(saved)
    } catch {
      // Bỏ qua nếu localStorage không khả dụng
    }
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Bỏ qua
    }
  }, [items])

  const addItem = useCallback(
    async (item: Omit<CartItem, 'quantity'>, quantity = 1) => {
      let nextQty = quantity
      setItems((prev) => {
        const existing = prev.find((i) => i.productId === item.productId)
        if (existing) {
          nextQty = existing.quantity + quantity
          return prev.map((i) => (i.productId === item.productId ? { ...i, quantity: nextQty } : i))
        }
        return [...prev, { ...item, quantity }]
      })

      void trackEvent('add_to_cart', {
        productId: item.productId,
        value: item.price * quantity,
        userId: session.user?.id,
      })

      if (!USE_MOCK && session.authenticated) {
        await apiRequest(`/cart/items/${encodeURIComponent(item.productId)}`, {
          method: 'PUT',
          body: JSON.stringify({ quantity: nextQty }),
        })
      }
    },
    [session.authenticated, session.user?.id],
  )

  const updateQuantity = useCallback(
    async (productId: string, quantity: number) => {
      if (quantity <= 0) {
        setItems((prev) => prev.filter((i) => i.productId !== productId))
        if (!USE_MOCK && session.authenticated) {
          await apiRequest(`/cart/items/${encodeURIComponent(productId)}`, { method: 'DELETE' })
        }
        return
      }
      setItems((prev) => prev.map((i) => (i.productId === productId ? { ...i, quantity } : i)))
      if (!USE_MOCK && session.authenticated) {
        await apiRequest(`/cart/items/${encodeURIComponent(productId)}`, {
          method: 'PUT',
          body: JSON.stringify({ quantity }),
        })
      }
    },
    [session.authenticated],
  )

  const removeItem = useCallback(
    async (productId: string) => {
      await updateQuantity(productId, 0)
    },
    [updateQuantity],
  )

  const clearCart = useCallback(() => setItems([]), [])

  const totalCount = useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items])
  const subtotal = useMemo(() => items.reduce((sum, i) => sum + i.price * i.quantity, 0), [items])

  return (
    <CartContext.Provider value={{ items, totalCount, subtotal, addItem, updateQuantity, removeItem, clearCart }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart phải được dùng bên trong CartProvider')
  return ctx
}
