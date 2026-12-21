import type { Metadata } from 'next'
import { buildBreadcrumbJsonLd, buildProductJsonLd, canonicalUrl } from '@/lib/seo'
import { getProductByIdOrSlug } from '@/services/product.service'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const product = await getProductByIdOrSlug(slug)
  return {
    title: product ? `${product.name} — Giao nhanh 2 giờ` : 'Chi tiết bó hoa',
    description: product?.description,
    alternates: { canonical: canonicalUrl(`/hoa/${slug}`) },
  }
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params
  const product = await getProductByIdOrSlug(slug)

  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      {product && (
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(buildProductJsonLd(product)) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(
                buildBreadcrumbJsonLd([
                  { name: 'Trang chủ', path: '/' },
                  { name: 'Danh mục bó hoa', path: '/bo-hoa' },
                  { name: product.name, path: `/hoa/${product.slug}` },
                ]),
              ),
            }}
          />
        </>
      )}
      <h1 className="text-2xl font-bold">{product ? product.name : `Bó hoa: ${slug}`}</h1>
      <p className="mt-2 text-neutral-600">
        {product ? product.description : 'Sẵn sàng hiển thị chi tiết bó hoa từ GET /products/{id} kèm JSON-LD SEO.'}
      </p>
    </main>
  )
}
