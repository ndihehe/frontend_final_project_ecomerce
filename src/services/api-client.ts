import type { ApiErrorBody, SessionInfo } from '@/types/api'

export const API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080/api/v1').replace(/\/$/, '')
export const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === 'true'

let cachedCsrfToken: string | null = null

export class ApiError extends Error {
  status: number
  code: string
  fieldErrors?: Record<string, string>

  constructor(status: number, body: ApiErrorBody) {
    super(body.message)
    this.status = status
    this.code = body.code
    this.fieldErrors = body.fieldErrors
  }
}

export function setCsrfToken(token: string | null) {
  cachedCsrfToken = token
}

export async function ensureCsrfToken(): Promise<string | null> {
  if (cachedCsrfToken) return cachedCsrfToken
  if (USE_MOCK) return 'mock-csrf-token'
  try {
    const res = await fetch(`${API_BASE_URL}/auth/session`, {
      method: 'GET',
      credentials: 'include',
    })
    if (res.ok) {
      const data = (await res.json()) as SessionInfo
      if (data.csrfToken) {
        cachedCsrfToken = data.csrfToken
        return cachedCsrfToken
      }
    }
  } catch {
    // Backend chưa chạy ở local
  }
  return null
}

const WRITE_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE'])

export async function apiRequest<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const method = (init.method || 'GET').toUpperCase()
  const headers = new Headers(init.headers)

  if (!(init.body instanceof FormData) && init.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  if (WRITE_METHODS.has(method)) {
    const csrf = await ensureCsrfToken()
    if (csrf && !headers.has('X-CSRF-TOKEN')) {
      headers.set('X-CSRF-TOKEN', csrf)
    }
  }

  const url = path.startsWith('http') ? path : `${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`
  const res = await fetch(url, {
    ...init,
    method,
    headers,
    credentials: 'include',
  })

  if (!res.ok) {
    let body: ApiErrorBody = { code: `HTTP_${res.status}`, message: res.statusText || 'Lỗi kết nối máy chủ' }
    try {
      const parsed = (await res.json()) as Partial<ApiErrorBody>
      if (parsed.code || parsed.message) {
        body = {
          code: parsed.code || body.code,
          message: parsed.message || body.message,
          fieldErrors: parsed.fieldErrors,
        }
      }
    } catch {
      // Giữ thông báo mặc định
    }
    throw new ApiError(res.status, body)
  }

  const contentType = res.headers.get('content-type') || ''
  if (contentType.includes('application/json')) {
    return (await res.json()) as T
  }
  return (await res.text()) as unknown as T
}
