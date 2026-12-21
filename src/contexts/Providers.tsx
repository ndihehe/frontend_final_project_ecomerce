'use client'

import type { ReactNode } from 'react'
import { GlassStyles } from '@/components/liquid-glass'
import { GlassToaster } from '@/components/liquid-glass/glass-toast'
import { AuthProvider } from './AuthContext'
import { CartProvider } from './CartContext'
import { UtmProvider } from './UtmContext'

export function Providers({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <UtmProvider>
        <CartProvider>
          <GlassStyles />
          {children}
          <GlassToaster />
        </CartProvider>
      </UtmProvider>
    </AuthProvider>
  )
}
