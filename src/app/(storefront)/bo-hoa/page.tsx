import type { Metadata } from 'next'
import { canonicalUrl } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Danh mục bó hoa & quà tặng',
  alternates: { canonical: canonicalUrl('/bo-hoa') },
}

export default function CataloguePage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="text-2xl font-bold">Danh mục bó hoa &amp; quà tặng</h1>
      <p className="mt-2 text-neutral-600">Sẵn sàng kết nối GET /products (tìm kiếm, lọc dịp, lọc giá, phân trang).</p>
    </main>
  )
}
