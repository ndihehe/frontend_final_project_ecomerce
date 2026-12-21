import type { Metadata } from 'next'
import { canonicalUrl } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  return {
    title: `Hoa dịp ${slug}`,
    alternates: { canonical: canonicalUrl(`/dip/${slug}`) },
  }
}

export default async function OccasionPage({ params }: Props) {
  const { slug } = await params
  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="text-2xl font-bold">Trang theo dịp: {slug}</h1>
      <p className="mt-2 text-neutral-600">Trang đích SEO/SEM lọc sản phẩm theo dịp và nhận tham số UTM.</p>
    </main>
  )
}
