import type { Metadata } from 'next'
import { Be_Vietnam_Pro, Cormorant_Garamond } from 'next/font/google'
import type { ReactNode } from 'react'
import { Providers } from '@/contexts/Providers'
import { SITE_URL } from '@/lib/seo'
import './globals.css'

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-be-vietnam-pro',
  display: 'swap',
})

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin', 'vietnamese'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant-garamond',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Hoa Tươi & Quà Tặng Hỏa Tốc 2 Giờ | Đề tài F2',
    template: '%s | Hoa Tươi Hỏa Tốc 2 Giờ',
  },
  description:
    'Nền tảng thương mại điện tử đặt hoa tươi và quà tặng giao hỏa tốc trong 2 giờ, gửi ảnh duyệt thực tế trước khi giao.',
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    siteName: 'Hoa Tươi Hỏa Tốc 2 Giờ (F2)',
  },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi" className={`${beVietnamPro.variable} ${cormorantGaramond.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
