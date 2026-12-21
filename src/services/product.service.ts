import { MOCK_PRODUCTS } from '@/mocks/data'
import type { Product, ProductQuery } from '@/types/api'
import { USE_MOCK, apiRequest } from './api-client'

export async function listProducts(query: ProductQuery = {}): Promise<Product[]> {
  if (USE_MOCK) {
    const q = (query.q || '').trim().toLowerCase()
    return MOCK_PRODUCTS.filter((p) => {
      if (query.occasion && !p.occasions.includes(query.occasion)) return false
      if (query.minPrice !== undefined && p.price < query.minPrice) return false
      if (query.maxPrice !== undefined && p.price > query.maxPrice) return false
      if (q && !`${p.name} ${p.description} ${p.stems || ''}`.toLowerCase().includes(q)) return false
      return true
    })
  }

  const params = new URLSearchParams()
  Object.entries(query).forEach(([k, v]) => {
    if (v !== undefined && v !== '') params.set(k, String(v))
  })
  const qs = params.toString()
  return apiRequest<Product[]>(`/products${qs ? `?${qs}` : ''}`)
}

export async function getProductByIdOrSlug(idOrSlug: string): Promise<Product | null> {
  if (USE_MOCK) {
    return MOCK_PRODUCTS.find((p) => p.id === idOrSlug || p.slug === idOrSlug) || null
  }
  return apiRequest<Product>(`/products/${encodeURIComponent(idOrSlug)}`)
}

export async function listProductReviews(productId: string) {
  if (USE_MOCK) return []
  return apiRequest<unknown[]>(`/products/${encodeURIComponent(productId)}/reviews`)
}
