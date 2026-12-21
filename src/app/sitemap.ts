import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo'
import { MOCK_OCCASIONS } from '@/mocks/data'
import { listProducts } from '@/services/product.service'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await listProducts().catch(() => [])
  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: 'daily', priority: 1 },
    { url: `${SITE_URL}/bo-hoa`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
  ]

  const occasionRoutes: MetadataRoute.Sitemap = MOCK_OCCASIONS.map((o) => ({
    url: `${SITE_URL}/dip/${o.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.8,
  }))

  const productRoutes: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${SITE_URL}/hoa/${p.slug}`,
    lastModified: now,
    changeFrequency: 'daily',
    priority: 0.85,
  }))

  return [...staticRoutes, ...occasionRoutes, ...productRoutes]
}
