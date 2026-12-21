import type { Metadata } from 'next'
import Link from 'next/link'
import { canonicalUrl } from '@/lib/seo'

export const metadata: Metadata = {
  alternates: { canonical: canonicalUrl('/') },
}

const ROUTES = [
  { group: 'Cửa hàng & SEO (Storefront)', items: ['/bo-hoa', '/hoa/bo-hong-phan-sinh-nhat', '/dip/sinh-nhat', '/dat-nhanh/demo-code', '/dat-hang', '/don-hang/ORD-DEMO-01', '/tai-khoan'] },
  { group: 'Vận hành nội bộ (Ops)', items: ['/van-hanh/cam-hoa', '/van-hanh/dieu-phoi', '/van-hanh/giao-hang'] },
  { group: 'Quản trị & Dashboard (Admin / C)', items: ['/admin/dashboard'] },
]

export default function HomePage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight">F2 Frontend — Khung Kiến trúc Khởi tạo</h1>
      <p className="mt-2 text-neutral-600">
        Thư mục Frontend độc lập đã sẵn sàng (Next.js App Router, Tailwind v4, Liquid Glass UI, OpenAPI client &amp; Event Tracker). Template giao diện cửa hàng sẽ được tích hợp vào Chặng 1.
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {ROUTES.map((section) => (
          <section key={section.group} className="rounded-xl border border-neutral-200 p-4">
            <h2 className="text-sm font-semibold text-neutral-900">{section.group}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {section.items.map((href) => (
                <li key={href}>
                  <Link href={href} className="text-blue-700 hover:underline">
                    {href}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  )
}
