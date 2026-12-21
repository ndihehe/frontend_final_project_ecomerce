import type { CheckoutPayload, CheckoutQuote, PhotoDecisionPayload } from '@/types/api'
import { USE_MOCK, apiRequest } from './api-client'

export async function quoteCheckout(payload: CheckoutPayload): Promise<CheckoutQuote> {
  if (USE_MOCK) {
    return {
      eligibleExpress2h: payload.deliveryType === 'EXPRESS',
      distanceKm: 4.2,
      subtotal: 450000,
      shippingFee: payload.deliveryType === 'EXPRESS' ? 35000 : 20000,
      discountAmount: payload.promotionCode ? 45000 : 0,
      totalAmount: 450000 + (payload.deliveryType === 'EXPRESS' ? 35000 : 20000) - (payload.promotionCode ? 45000 : 0),
      estimatedMinutes: payload.deliveryType === 'EXPRESS' ? 95 : 240,
      message: 'Khu vực hỗ trợ giao hỏa tốc trong 2 giờ (dữ liệu mẫu).',
    }
  }
  return apiRequest<CheckoutQuote>('/checkout/quote', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function createOrder(payload: CheckoutPayload) {
  return apiRequest<Record<string, unknown>>('/orders', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function createVnPayPayment(orderId: string) {
  return apiRequest<Record<string, unknown>>(`/orders/${encodeURIComponent(orderId)}/payments`, {
    method: 'POST',
  })
}

export async function getOrderDetail(orderId: string) {
  return apiRequest<Record<string, unknown>>(`/orders/${encodeURIComponent(orderId)}`)
}

export async function submitPhotoDecision(orderId: string, payload: PhotoDecisionPayload) {
  return apiRequest<Record<string, unknown>>(`/orders/${encodeURIComponent(orderId)}/photo-decision`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function createAddress(payload: Record<string, unknown>) {
  return apiRequest<Record<string, unknown>>('/addresses', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function listAddresses() {
  return apiRequest<Record<string, unknown>[]>('/addresses')
}
