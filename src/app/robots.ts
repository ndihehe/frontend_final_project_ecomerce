import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/bo-hoa', '/hoa/', '/dip/', '/dat-nhanh/'],
        disallow: ['/admin', '/van-hanh', '/dat-hang', '/don-hang', '/tai-khoan'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
