import { apiRequest } from './api-client'

// Nhóm API Vận hành (Cắm hoa, Điều phối, Giao hàng) & Ngày kỷ niệm theo docs/openapi.json

export const prepService = {
  listOrders: () => apiRequest<Record<string, unknown>[]>('/prep/orders'),
  startOrder: (orderId: string) =>
    apiRequest<Record<string, unknown>>(`/prep/orders/${encodeURIComponent(orderId)}/start`, { method: 'POST' }),
  uploadPreDeliveryPhoto: (orderId: string, file: File) => {
    const form = new FormData()
    form.append('file', file)
    return apiRequest<Record<string, unknown>>(`/prep/orders/${encodeURIComponent(orderId)}/photos`, {
      method: 'POST',
      body: form,
    })
  },
}

export const dispatchService = {
  listOrders: () => apiRequest<Record<string, unknown>[]>('/dispatch/orders'),
  getSuggestions: () => apiRequest<Record<string, unknown>>('/dispatch/suggestions'),
  recalculate: () => apiRequest<Record<string, unknown>>('/dispatch/suggestions/recalculate', { method: 'POST' }),
  createTrip: (payload: Record<string, unknown>) =>
    apiRequest<Record<string, unknown>>('/dispatch/trips', { method: 'POST', body: JSON.stringify(payload) }),
  handoverTrip: (tripId: string) =>
    apiRequest<Record<string, unknown>>(`/dispatch/trips/${encodeURIComponent(tripId)}/handover`, { method: 'POST' }),
}

export const courierService = {
  listTrips: () => apiRequest<Record<string, unknown>[]>('/courier/trips'),
  acceptTrip: (tripId: string) =>
    apiRequest<Record<string, unknown>>(`/courier/trips/${encodeURIComponent(tripId)}/accept`, { method: 'POST' }),
  startTrip: (tripId: string) =>
    apiRequest<Record<string, unknown>>(`/courier/trips/${encodeURIComponent(tripId)}/start`, { method: 'POST' }),
  uploadProof: (stopId: string, file: File) => {
    const form = new FormData()
    form.append('file', file)
    return apiRequest<Record<string, unknown>>(`/courier/stops/${encodeURIComponent(stopId)}/proof`, {
      method: 'POST',
      body: form,
    })
  },
  reportIncident: (stopId: string, payload: Record<string, unknown>) =>
    apiRequest<Record<string, unknown>>(`/courier/stops/${encodeURIComponent(stopId)}/incident`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
}

export const anniversaryService = {
  list: () => apiRequest<Record<string, unknown>[]>('/anniversaries'),
  create: (payload: Record<string, unknown>) =>
    apiRequest<Record<string, unknown>>('/anniversaries', { method: 'POST', body: JSON.stringify(payload) }),
  update: (id: string, payload: Record<string, unknown>) =>
    apiRequest<Record<string, unknown>>(`/anniversaries/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
  remove: (id: string) =>
    apiRequest<Record<string, unknown>>(`/anniversaries/${encodeURIComponent(id)}`, { method: 'DELETE' }),
  getQuickOrder: (code: string) =>
    apiRequest<Record<string, unknown>>(`/quick-order/${encodeURIComponent(code)}`),
}
