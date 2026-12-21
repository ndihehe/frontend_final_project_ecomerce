import type { AnalyticsEventPayload, FunnelEventName, UtmParams } from '@/types/api'
import { API_BASE_URL, USE_MOCK, ensureCsrfToken } from './api-client'

const SESSION_KEY = 'f2.session_id'
const UTM_KEY = 'f2.utm'
const PURCHASE_SENT_KEY = 'f2.purchase_sent'

export function getOrCreateSessionId(): string {
  if (typeof window === 'undefined') return 'ssr'
  let id = sessionStorage.getItem(SESSION_KEY)
  if (!id) {
    id = `sess_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`
    sessionStorage.setItem(SESSION_KEY, id)
  }
  return id
}

export function detectDeviceType(): 'mobile' | 'tablet' | 'desktop' {
  if (typeof window === 'undefined') return 'desktop'
  const w = window.innerWidth
  if (w < 768) return 'mobile'
  if (w < 1024) return 'tablet'
  return 'desktop'
}

export function captureUtmFromUrl(search: string): UtmParams {
  if (typeof window === 'undefined') return {}
  const params = new URLSearchParams(search)
  const next: UtmParams = {}

  const utmSource = params.get('utm_source')
  const utmMedium = params.get('utm_medium')
  const utmCampaign = params.get('utm_campaign')
  const utmId = params.get('utm_id')

  if (utmSource) next.utm_source = utmSource
  if (utmMedium) next.utm_medium = utmMedium
  if (utmCampaign) next.utm_campaign = utmCampaign
  if (utmId) next.utm_id = utmId

  // Nhận diện dự phòng theo link thực tế (Google Ads gad_source/gclid hoặc Facebook fbclid)
  if (!next.utm_source) {
    if (params.get('gad_source') || params.get('gclid')) {
      next.utm_source = 'google'
      next.utm_medium = 'cpc'
    } else if (params.get('fbclid')) {
      next.utm_source = 'facebook'
      next.utm_medium = 'social'
    }
  }

  if (Object.keys(next).length > 0) {
    sessionStorage.setItem(UTM_KEY, JSON.stringify(next))
    return next
  }

  return getSavedUtm()
}

export function getSavedUtm(): UtmParams {
  if (typeof window === 'undefined') return {}
  try {
    return JSON.parse(sessionStorage.getItem(UTM_KEY) || '{}') as UtmParams
  } catch {
    return {}
  }
}

function hasTrackedPurchase(orderId: string): boolean {
  if (typeof window === 'undefined') return false
  try {
    const sent = JSON.parse(sessionStorage.getItem(PURCHASE_SENT_KEY) || '[]') as string[]
    return sent.includes(orderId)
  } catch {
    return false
  }
}

function markPurchaseTracked(orderId: string) {
  if (typeof window === 'undefined') return
  try {
    const sent = JSON.parse(sessionStorage.getItem(PURCHASE_SENT_KEY) || '[]') as string[]
    if (!sent.includes(orderId)) {
      sent.push(orderId)
      sessionStorage.setItem(PURCHASE_SENT_KEY, JSON.stringify(sent))
    }
  } catch {
    // Bỏ qua nếu trình duyệt chặn storage
  }
}

export async function trackEvent(
  eventName: FunnelEventName,
  details: { productId?: string; orderId?: string; value?: number; userId?: string } = {},
): Promise<void> {
  if (typeof window === 'undefined') return

  // Chống bắn trùng sự kiện purchase khi khách F5 lại trang kết quả thanh toán
  if (eventName === 'purchase' && details.orderId) {
    if (hasTrackedPurchase(details.orderId)) return
    markPurchaseTracked(details.orderId)
  }

  const utm = getSavedUtm()
  const payload: AnalyticsEventPayload = {
    event_name: eventName,
    session_id: getOrCreateSessionId(),
    user_id: details.userId,
    device_type: detectDeviceType(),
    page_url: window.location.pathname + window.location.search,
    product_id: details.productId,
    order_id: details.orderId,
    value: details.value,
    ...utm,
    timestamp: new Date().toISOString(),
  }

  if (USE_MOCK) {
    if (process.env.NODE_ENV === 'development') {
      console.info('[tracker:mock]', payload)
    }
    return
  }

  try {
    const csrf = await ensureCsrfToken()
    await fetch(`${API_BASE_URL}/analytics/events`, {
      method: 'POST',
      credentials: 'include',
      keepalive: true,
      headers: {
        'Content-Type': 'application/json',
        ...(csrf ? { 'X-CSRF-TOKEN': csrf } : {}),
      },
      body: JSON.stringify(payload),
    })
  } catch {
    // Không làm gián đoạn trải nghiệm mua sắm nếu tracking lỗi mạng
  }
}
