// Kiểu dữ liệu TypeScript đồng bộ với docs/openapi.json (v0.1.0)

export type UserRole = 'CUSTOMER' | 'FLORIST' | 'DISPATCHER' | 'COURIER' | 'ADMIN'

export interface ApiErrorBody {
  code: string
  message: string
  fieldErrors?: Record<string, string>
}

export interface LoginPayload {
  email: string
  password: string
}

export interface SessionInfo {
  authenticated: boolean
  csrfToken?: string
  user?: {
    id: string
    email: string
    fullName?: string
    role: UserRole
  }
}

export interface Product {
  id: string
  slug: string
  name: string
  price: number
  badge?: string
  description: string
  story?: string
  stems?: string
  wrapping?: string
  imageUrl?: string
  occasions: string[]
  inStock?: boolean
  ratingAvg?: number
  reviewCount?: number
}

export interface ProductQuery {
  q?: string
  occasion?: string
  flowerType?: string
  sort?: string
  minPrice?: number
  maxPrice?: number
  page?: number
  size?: number
}

export interface CartItemPayload {
  quantity: number
}

export interface CartItem {
  productId: string
  slug: string
  name: string
  price: number
  quantity: number
  imageUrl?: string
}

export type DeliveryType = 'EXPRESS' | 'STANDARD'

export interface CheckoutPayload {
  addressId: string
  deliveryType: DeliveryType
  promotionCode?: string
  cardMessage?: string
  scheduledAt?: string
}

export interface CheckoutQuote {
  eligibleExpress2h: boolean
  distanceKm?: number
  subtotal: number
  shippingFee: number
  discountAmount: number
  totalAmount: number
  estimatedMinutes?: number
  message?: string
}

export type PhotoDecisionType = 'APPROVE' | 'REQUEST_CHANGES'

export interface PhotoDecisionPayload {
  photoId: string
  decision: PhotoDecisionType
  reason?: string
}

export interface UtmParams {
  utm_source?: string
  utm_medium?: string
  utm_campaign?: string
  utm_id?: string
}

export type FunnelEventName =
  | 'banner_click'
  | 'product_view'
  | 'add_to_cart'
  | 'begin_checkout'
  | 'purchase'

export interface AnalyticsEventPayload extends UtmParams {
  event_name: FunnelEventName
  session_id: string
  user_id?: string
  device_type: 'mobile' | 'tablet' | 'desktop'
  page_url: string
  product_id?: string
  order_id?: string
  value?: number
  timestamp: string
}
